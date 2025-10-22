import "./App.css";
import LoginForm from "./components/LoginForm";

function App() {
  const handleLogin = (data) => {
    console.log("data login: ", data);
  };
  return (
    <LoginForm onSubmit={handleLogin}>
      <LoginForm.Input label="UserName" name="username" />
      <LoginForm.Input label="Password" name="password" />
      <LoginForm.Input label="Role" name="role" />
      <LoginForm.SubmitButton>Login</LoginForm.SubmitButton>
    </LoginForm>
  );
}

export default App;
