import {z} from 'zod';

const clean =(text)=> text.replace(/[<>]/g, '');

const studentSchema = z.object({
    name: z.coerce.string().min(4,"Minimum 4 characters required").max(25,"Maximum 25 characters allowed").regex(/^[a-zA-Z .]+$/).trim().transform(clean),
    email: z.string().toLowerCase().email("Invalid email address").trim().transform(clean),
    age: z.coerce.number().int().min(18,"Minimum age is 18").max(60,"Maximum age is 60"),
    course: z.enum(['MERN','C++','PYTHON','JAVA'], "Invalid course selected"),
});
export default studentSchema