import { useState } from 'react'
import { useForm, Controller } from "react-hook-form"
import { TextField } from "@mui/material"
import TanstackForm from './TanstackForm';

function App() {

  const { register, control, value, setValue, handleSubmit, watch, formState: {errors} } = useForm({
    defaultValues: {
      username: "",
      email: "",
      age: null,
      gender: null,
      message: "some custom message"
    }
  });

  const submitHandler = (data) => {
    console.log(data)
  }

  return (
    <div className="container">
      <h1>React Hook Form</h1>

      <form onSubmit={handleSubmit(submitHandler)}>

        {errors.username && <span>{errors.username.message}</span>}
        <input type="text" placeholder='username' {...register("username", {
          required: "Username is required",
          minLength: 4
        })} />
        <input type="email" placeholder='email' {...register("email", {
          required: true,
        })} />
        {errors.age && <span>{errors.age.message}</span>}
        <input type="number" placeholder='age' {...register("age", { min: 18, max: 99 })} />
        <select {...register("gender")}>
          <option value="female">female</option>
          <option value="male">male</option>
          <option value="other">other</option>
        </select>

        {/* EXTERNAL LIBRARY COMPONENT */}
        <Controller
          name="message" 
          control={control}
          render={({ field }) => <TextField placeholder='External Lib' variant='outlined' {...field} />}
        />
        


        <input type="submit" value="Submit" />
      </form>


      <TanstackForm />


    </div>
  )
}

export default App
