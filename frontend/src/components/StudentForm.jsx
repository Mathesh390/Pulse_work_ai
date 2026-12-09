import { Button } from '@base-ui/react'
import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import studentSchema from '../lib/studentSchema'

const StudentForm = ({ addOn }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({ resolver: zodResolver(studentSchema) })

  const submit = (data) => {
    addOn(data)
    reset()
  }
  return (
    <div>
      <form onSubmit={handleSubmit(submit)}>
        <input {...register("name")} placeholder="Name" />
        <p>{errors.Name?.message}</p>
        <input {...register("email")} placeholder="Email" />
        <p>{errors.Email?.message}</p>
        <input {...register("age",{valueAsNumber:true})} placeholder="Age" type="number" />
        <p>{errors.Age?.message}</p>
        <select {...register("course")}>
          <option value="MERN">MERN</option>
          <option value="C++">C++</option>
          <option value="PYTHON">PYTHON</option>
          <option value="JAVA">JAVA</option>
        </select>
        <p>{errors.course?.message}</p>
        <Button type="submit" variant="primary">Submit</Button>
      </form>
    </div>
  )
}

export default StudentForm