import React, {useEffect, useState} from "react";
import UserCard from "./components/UserCard";
import "./App.css";

function App(){
  const[users, setUsers]=useState([]);
  const[search, setSearch]=useState("");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    age: "",
    email: "",});
  const [errors, setErrors] = useState({});
  useEffect(()=>{
    fetch("https://dummyjson.com/users")
      .then(res=>res.json())
      .then(data=>setUsers(data.users))
      .catch(err=>console.log(err));}, []);
  const handleChange=(e)=>{
    setForm({
      ...form,
      [e.target.name]: e.target.value,});};
  const validate=()=>{let newErrors = {};
    if (!form.firstName) newErrors.firstName = "введите имя";
    if (!form.lastName) newErrors.lastName = "введите фамилию";
    if (!form.email.includes("@")) newErrors.email = "некорректный email";
    if (form.age <= 0) newErrors.age = "возраст должен быть больше 0";
    return newErrors;};
  const handleSubmit=(e)=>{e.preventDefault();
    const validationErrors=validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    const newUser={
      ...form,
      id: Date.now(),};
    setUsers(prev => [newUser, ...prev]);
    setForm({
      firstName: "",
      lastName: "",
      age: "",
      email: "",});
    setErrors({});};
  const filteredUsers = users.filter(user =>
    `${user.firstName} ${user.lastName}`
      .toLowerCase()
      .includes(search.toLowerCase()));
  return(
    <div className="app">
      <h1 className="app__title">Users</h1>
      <input
        className="app__search"
        placeholder="Поиск..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <form className="form" onSubmit={handleSubmit}>
        <input name="firstName" placeholder="имя" value={form.firstName} onChange={handleChange}/>
        {errors.firstName && <p className="error">{errors.firstName}</p>}
        <input name="lastName" placeholder="Фамилия" value={form.lastName} onChange={handleChange}/>
        {errors.lastName && <p className="error">{errors.lastName}</p>}
        <input name="age" type="number" placeholder="возраст" value={form.age} onChange={handleChange}/>
        {errors.age && <p className="error">{errors.age}</p>}
        <input name="email" placeholder="email" value={form.email} onChange={handleChange}/>
        {errors.email && <p className="error">{errors.email}</p>}
        <button type="submit">добавить</button>
      </form>
      <div className="users">
        {filteredUsers.map(user => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

export default App;