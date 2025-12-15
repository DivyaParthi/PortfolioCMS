const AdminLogin = () => {
  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>Admin Login</h1>
      <form>
        <input type="text" placeholder="Username" /><br /><br />
        <input type="password" placeholder="Password" /><br /><br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default AdminLogin;
