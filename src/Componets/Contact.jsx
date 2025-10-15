// import React, { useState } from 'react'

// const Contact = () => {
//     const [result, setResult] = useState("");

//     const onSubmit = async (event) => {
//         event.preventDefault();
//         setResult("Sending....");
//         const formData = new FormData(event.target);

//         formData.append("access_key", "5647674e-3629-40e3-afee-9f5033d10659");

//         const response = await fetch("https://api.web3forms.com/submit", {
//             method: "POST",
//             body: formData
//         });

//         const data = await response.json();

//         if (data.success) {
//             alert("Form Submitted Successfully")
//             setResult("");
//             event.target.reset();
//         } else {
//             console.log("Error", data);
//             alert(data.message)
//             setResult("");
//         }
//         return (
//             <div className='p-6 py-20 lg:px-32 text-center w-full overflow-hidden' id="Contact">
//                 <h1 className='mb-2 font-bold text-center text-2xl sm:text-4xl'>Conatct <span className='underline underline-offset-4 decoration-1 under font-light'>With-Us</span></h1>
//                 <p className='text-center text-gray-400 mx-auto max-w-80 mb-12'>Ready To Make Move?Lets Built Your Feature Together</p>
//                 <form onSubmit={onSubmit} action="" className='max-w-2xl mx-auto pt-8 text-gray-800'>
//                     <div className='flex flex-wrap'>
//                         <div className='w-full md:w-1/2 text-left'>
//                             Your name
//                             <input type="text" name="Name" placeholder='Your Name' required
//                                 className='w-full border border-gray-300 rounded py-3 px-4 mt-2'
//                             />
//                         </div>
//                         <div className='w-full md:w-1/2 text-left md:pl-4'>
//                             Your name
//                             <input type="email" name="Email" placeholder='Your Email' required
//                                 className='w-full border border-gray-300 rounded py-3 px-4 mt-2'
//                             />
//                         </div>
//                     </div>

//                     <div className='my-6 text-left' >
//                         Message
//                         <textarea className='w-full border border-gray-300 rounded py-3 px-4 mt-2 h-48 resize-none'
//                             name="message" id="" placeholder='Message' required></textarea>
//                     </div>
//                     <button className='bg-blue-700 text-white rounded px-12 py-2 mb-10 hover:bg-blue-400'>{result?result:"Send Message"}</button>
//                 </form>
//             </div>

//         )
//     }
// }
//  export default Contact


import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';

const Contact = () => {
    const [result, setResult] = useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);

        formData.append("access_key", "c4a7250f-4fa9-431a-8bd4-8c2fc13adf28");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData,
        });

        const data = await response.json();

        if (data.success) {
            toast.success("Form Submitted Successfully!", {
                position: "top-center",
                autoClose: 2000,
            });
            // alert("Form Submitted Successfully");
            setResult("");
            event.target.reset();
        } else {
            console.log("Error", data);
            alert(data.message);
            setResult("");
        }
    };

    // ✅ The return should be here — not inside onSubmit
    return (
        <div className='p-6 py-20 lg:px-32 text-center w-full overflow-hidden' id="Contact">
            <h1 className='mb-2 font-bold text-center text-2xl sm:text-4xl'>
                Contact <span className='underline underline-offset-4 decoration-1 font-light'>With Us</span>
            </h1>
            <p className='text-center text-gray-400 mx-auto max-w-80 mb-12'>
                Ready To Make Move? Let's Build Your Future Together
            </p>
            <form onSubmit={onSubmit} className='max-w-2xl mx-auto pt-8 text-gray-800'>
                <div className='flex flex-wrap'>
                    <div className='w-full md:w-1/2 text-left'>
                        Your Name
                        <input
                            type="text"
                            name="Name"
                            placeholder='Your Name'
                            required
                            className='w-full border border-gray-300 rounded py-3 px-4 mt-2'
                        />
                    </div>
                    <div className='w-full md:w-1/2 text-left md:pl-4'>
                        Your Email
                        <input
                            type="email"
                            name="Email"
                            placeholder='Your Email'
                            required
                            className='w-full border border-gray-300 rounded py-3 px-4 mt-2'
                        />
                    </div>
                </div>

                <div className='my-6 text-left'>
                    Message
                    <textarea
                        className='w-full border border-gray-300 rounded py-3 px-4 mt-2 h-48 resize-none'
                        name="message"
                        placeholder='Message'
                        required
                    ></textarea>
                </div>

                <button className='bg-blue-700 text-white rounded px-12 py-2 mb-10 hover:bg-blue-400'>
                    {result ? result : "Send Message"}
                </button>
            </form>
            <ToastContainer />
        </div>
    );
};

export default Contact;
