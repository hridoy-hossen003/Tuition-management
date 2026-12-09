import { signIn } from "../../services/auth.service";


const Login = () => {
  const handleLogin = async () => {
    const credentials = {
      email: "your-email@example.com",
      password: "your-password",
    };

    const response = await signIn(credentials);

    console.log(response.data.user.name);
  
  };

  return (
    <div>
      <button onClick={handleLogin} className="btn btn-primary">Test Login</button>
    </div>
  );
};

export default Login;
