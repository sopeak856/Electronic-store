import { defineStore } from "pinia";
import axios from "axios";

// Set to true to run entirely offline without network calls
const USE_LOCAL = false;

const API = "http://localhost:5000";

// Local mock data (used when USE_LOCAL=true)
const _local = {
  users: [
    { id: 1, email: "test@example.com", password: "password", name: "Test User", isAdmin: true }
  ],
  products: [
    { id: 1, name: "Sample Product", price: 9.99, image: "https://via.placeholder.com/300", description: "This is a sample product used in offline mode." }
  ],
  orders: []
};

export const useShopStore = defineStore("shop", {
 state: () => ({
  products: [],
  cart: [],
  user: JSON.parse(localStorage.getItem("user")) || null
 }),

 actions: {
  async loadProducts(){
    if(USE_LOCAL){
      this.products = _local.products;
      return this.products;
    }
    const res = await axios.get(API + "/products");
    this.products = res.data;
  },

  addToCart(p){
   const item = this.cart.find(a=>a.id===p.id);
   if(item) item.qty++;
   else this.cart.push({...p, qty:1});
  },

  removeItem(id){
   this.cart = this.cart.filter(p=>p.id!==id);
  },

  async placeOrder(order){
    if(USE_LOCAL){
     const id = _local.orders.length + 1;
     _local.orders.push({ id, ...order });
     this.cart = [];
     return { ok: true };
    }
    await axios.post(API + "/order", order);
    this.cart=[];
  },

  // Admin helpers (work offline when USE_LOCAL=true)
  async adminLoadProducts(){
    if(USE_LOCAL){
      return _local.products;
    }
    const res = await axios.get(API + "/admin/products");
    return res.data;
  },

  async adminAddProduct(data){
    if(USE_LOCAL){
      const id = _local.products.length + 1;
      const p = { id, ...data };
      _local.products.push(p);
      return p;
    }
    const res = await axios.post(API + "/admin/products", data);
    return res.data;
  },

  async adminDeleteProduct(id){
    if(USE_LOCAL){
      const idx = _local.products.findIndex(p=>p.id===id);
      if(idx>-1) _local.products.splice(idx,1);
      return { ok: true };
    }
    await axios.delete(API + "/admin/products/"+id);
    return { ok: true };
  },

  async adminLoadOrders(){
    if(USE_LOCAL) return _local.orders;
    const res = await axios.get(API + "/admin/orders");
    return res.data;
  },

  async adminUpdateOrder(id,status){
    if(USE_LOCAL){
      const o = _local.orders.find(x=>x.id===id);
      if(o) o.status = status;
      return { ok: true };
    }
    await axios.put(API + "/admin/orders/"+id,{status});
    return { ok: true };
  },

  async adminLoadUsers(){
    if(USE_LOCAL) return _local.users.map(u=>({ id: u.id, email: u.email, name: u.name }));
    const res = await axios.get(API + "/admin/users");
    return res.data;
  },

  async adminUpdateUser(id, data){
    if(USE_LOCAL){
      const user = _local.users.find(u=>u.id===id && !u.isAdmin);
      if(!user) return { error: 'User not found' };
      user.name = data.name;
      user.email = data.email;
      return { id: user.id, name: user.name, email: user.email };
    }
    try{
      const res = await axios.put(API + "/admin/users/"+id, data);
      return res.data;
    }catch(err){
      return { error: err.response?.data?.message || err.message || 'Network error' };
    }
  },

  async adminDeleteUser(id){
    if(USE_LOCAL){
      const idx = _local.users.findIndex(u=>u.id===id && !u.isAdmin);
      if(idx===-1) return { error: 'User not found' };
      _local.users.splice(idx,1);
      return { ok: true };
    }
    try{
      await axios.delete(API + "/admin/users/"+id);
      return { ok: true };
    }catch(err){
      return { error: err.response?.data?.message || err.message || 'Network error' };
    }
  },

  async adminLoadAdmins(){
    if(USE_LOCAL) return _local.users.filter(u=>u.isAdmin).map(u=>({ id: u.id, email: u.email, name: u.name }));
    const res = await axios.get(API + "/admin/admins");
    return res.data;
  },

  async adminAddAdmin(data){
    if(USE_LOCAL){
      const exists = _local.users.find(u => u.email === data.email);
      if (exists) return { error: 'Email already registered' };
      const id = _local.users.length + 1;
      const admin = { id, ...data, isAdmin: true };
      _local.users.push(admin);
      const { password: _p, ...safe } = admin;
      return safe;
    }
    try{
      const res = await axios.post(API + "/admin/admins", data);
      return res.data;
    }catch(err){
      return { error: err.response?.data?.message || err.message || 'Network error' };
    }
  },

  async adminUpdateAdmin(id, data){
    if(USE_LOCAL){
      const admin = _local.users.find(u=>u.id===id && u.isAdmin);
      if(!admin) return { error: 'Admin not found' };
      admin.name = data.name;
      admin.email = data.email;
      return { id: admin.id, name: admin.name, email: admin.email };
    }
    try{
      const res = await axios.put(API + "/admin/admins/"+id, data);
      return res.data;
    }catch(err){
      return { error: err.response?.data?.message || err.message || 'Network error' };
    }
  },

  async adminDeleteAdmin(id){
    if(USE_LOCAL){
      const idx = _local.users.findIndex(u=>u.id===id && u.isAdmin);
      if(idx===-1) return { error: 'Admin not found' };
      _local.users.splice(idx,1);
      return { ok: true };
    }
    try{
      await axios.delete(API + "/admin/admins/"+id);
      return { ok: true };
    }catch(err){
      return { error: err.response?.data?.message || err.message || 'Network error' };
    }
  },

  async login(email,password){
   if(USE_LOCAL){
     const user = _local.users.find(u=>u.email===email && u.password===password);
     if(user){
       const { password: _p, ...safe } = user;
       this.user = safe;
       localStorage.setItem("user",JSON.stringify(safe));
       return safe;
     }
     return { error: 'Invalid credentials' };
   }
   try{
     const res = await axios.post(API + "/login",{email,password});
     if(res.data && res.data.id){
       this.user = res.data;
       localStorage.setItem("user",JSON.stringify(res.data));
     }
     return res.data;
   }catch(err){
     return { error: err.response?.data?.message || err.message || 'Network error' };
   }
  },

  async register(data){
    if(USE_LOCAL){
      // Prevent duplicate email registration in local mode
      const exists = _local.users.find(u => u.email === data.email);
      if (exists) return { error: 'Email already registered' };
      const id = _local.users.length + 1;
      _local.users.push({ id, ...data });
      return { id };
    }
    try{
      const res = await axios.post(API + "/register",data);
      return res.data;
    }catch(err){
      return { error: err.response?.data?.message || err.message || 'Network error' };
    }
  },

  logout(){
   this.user=null;
   localStorage.removeItem("user");
  }
 }
});
