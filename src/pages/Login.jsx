import { SignIn } from "@clerk/clerk-react";

const Login = () => {
  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div style={{ width: "400px" }}>
        <SignIn />
      </div>
    </div>
  );
};

export default Login;