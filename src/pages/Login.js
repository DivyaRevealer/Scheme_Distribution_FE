import React, { useState } from 'react';
import { Button, Label, TextInput } from 'flowbite-react';
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.css';
import '../style/Login.css';
import axios from "axios";
const Login = () => {
    const navigate = useNavigate();
    const [Input, setInput] = useState({ username: "", password: "" });

    const onChangeValue = (e) => {
        setInput({ ...Input, [e.target.name]: e.target.value });
    };

    // const loginSubmit = (e) => {
    //     e.preventDefault(); // Prevent default form submission
    //     if (Input.username === "superadmin" && Input.password === "super123") {
    //         navigate('/dashboard');
    //         sessionStorage.setItem("adminflag", 1);
    //     } else if (Input.username === "admin" && Input.password === "admin123") {
    //         navigate('/dashboard');
    //         sessionStorage.setItem("adminflag", 2);
    //     } else {
    //         Swal.fire({
    //             icon: "error",
    //             text: "Wrong password or username",
    //             timer: 2000,
    //             showConfirmButton: false
    //         });
    //     }
    // };
    const loginSubmit = (e) => {
        e.preventDefault(); // Prevent default form submission
    
        try {
          axios
            .post(`/auth/login`, {
              username: Input.username,
              password: Input.password,
            })
            .then((response) => {
            
              if (response.data.status == 1) {
                sessionStorage.setItem("token", response.data.token);
                if(sessionStorage.getItem("flag") == "Scheme"){
                  navigate('/dashboard');
                }
                else if(sessionStorage.getItem("flag") == "Incentive"){
                  navigate('/incentivedashboard');
                }
                sessionStorage.setItem("flag", response.data.role);
                sessionStorage.setItem("user", response.data.username);
              
              } else {
                Swal.fire({
                  icon: "error",
                  text: "Wrong password or username",
                  timer: 2000,
                  showConfirmButton: false,
                });
              }
            });
        } catch (error) {
          // window.location.reload();
          console.error("Error fetching Login Data:", error);
        }
      };

    return (
        <div className="login-container">
            <div className="contact-box">
                <div className="p-6 login-card bg-white">
                    <form className="flex flex-col gap-4" onSubmit={loginSubmit}>
                       {/* <img src={require("../images/Oppo-Logo.png")} alt="Description of image" /> */}
                        <div class="text-2xl text-center font-bold text-green-custom">
                        Scheme Management
                        </div>
                        <div>
                            <Label htmlFor="email1" value="Username" />
                            <TextInput name="username" id="username" type="text" required onChange={(e) => onChangeValue(e)} />
                        </div>
                        <div>
                            <Label htmlFor="password1" value="Password" />
                            <TextInput name="password" id="password" type="password" required onChange={(e) => onChangeValue(e)} />
                        </div>

                        <div className="flex justify-center gap-4">
                            <Button type="submit" style={{ backgroundColor: '#FF8A27' }} >Submit</Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
