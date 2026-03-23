import React, { useEffect, useState } from 'react'
import { useRef } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()

    const [form, setform] = useState({ site: "", user: "", password: "" })
    const [passwordArray, setpasswordArray] = useState([])

    // ✅ GET PASSWORDS FROM DB
    const getPasswords = async () => {
        try {
            let req = await fetch("http://localhost:3000/")
            let passwords = await req.json()
            setpasswordArray(passwords)
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        getPasswords()
    }, [])

    // ✅ EDIT PASSWORD (DELETE OLD + FILL FORM)
    const editPassword = async (id) => {
        const selectedItem = passwordArray.find(item => item.id === id)

        // Fill form
        setform({
            site: selectedItem.site,
            user: selectedItem.user,
            password: selectedItem.password
        })

        // Delete from DB to avoid duplicate
        await fetch(`http://localhost:3000/password/${id}`, {
            method: "DELETE"
        })

        toast.info("Edit mode: Update and click save")
        getPasswords()
    }

    // ✅ DELETE PASSWORD
    const deletePassword = async (id) => {
        await fetch(`http://localhost:3000/password/${id}`, {
            method: "DELETE"
        })

        toast.success("Deleted Successfully")
        getPasswords()
    }

    // ✅ SHOW / HIDE PASSWORD
    const showPassword = () => {
        if (ref.current.src.includes("close_eye.png")) {
            ref.current.src = "icons/open_eye.png"
            passwordRef.current.type = "text"
        } else {
            ref.current.src = "icons/close_eye.png"
            passwordRef.current.type = "password"
        }
    }

    // ✅ SAVE PASSWORD
    const savePassword = async () => {
        if (form.site.length > 3 && form.user.length > 3 && form.password.length > 3) {

            const newEntry = { ...form, id: uuidv4() }

            await fetch("http://localhost:3000/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newEntry)
            })

            setform({ site: "", user: "", password: "" })
            toast.success("Saved Successfully")

            getPasswords()
        } else {
            toast.error("All fields must be at least 4 characters")
        }
    }

    // ✅ COPY TEXT
    const copyText = (text) => {
        toast.success('Copied to Clipboard', {
            position: "top-right",
            autoClose: 1000,
            hideProgressBar: true,
        });
        navigator.clipboard.writeText(text)
    }

    // ✅ HANDLE INPUT CHANGE
    const handlechange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={1000}
                hideProgressBar={true}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"

            />
            {/* <div className="absolute inset-0 -z-10 h-full w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#ffffff_40%,#22c55e_100%)]"></div> */}

            <h1 className='text-green-500 text-4xl mx-auto font-bold flex justify-center my-10'>Our own Password Manager</h1>
            <div className="min-h-full max-w-3xl mx-auto ">
                <div className="px-2 md:px-0 md:container ">
                    <div className='p-4 flex flex-col text-black w-full py-4'>
                        <input value={form.site} onChange={handlechange} placeholder='Enter Website URL' className='rounded-full border border-green-700  text-center py-1' type="text" name="site" />
                        <div className='flex flex-col md:flex-row gap-10 p-4 w-full'>
                            <input value={form.user} onChange={handlechange} placeholder='Enter UserID' className='rounded-full border w-full border-green-500  text-center py-1' type="text" name="user" />
                            <div className="relative w-full">
                                <input ref={passwordRef} value={form.password} onChange={handlechange} placeholder='Password' className='rounded-full border w-full border-green-500  text-center py-1' type="password" name="password" />
                                <span className='right-1 absolute top-0 cursor-pointer' onClick={showPassword}>
                                    <img className='p-0' ref={ref} width={28} src="icons/open_eye.png" alt="eye" />
                                </span>
                            </div>

                        </div>
                    </div>
                    <div className='justify-center flex align-center mx-auto rounded-full bg-green-500 gap-2 max-w-52 hover:bg-green-200 '>
                        <lord-icon
                            src="https://cdn.lordicon.com/gzqofmcx.json"
                            trigger="hover"
                        >
                        </lord-icon>
                        <button onClick={savePassword} className='text-black-700  font-bold'>Save</button>
                    </div>

                    <div className="passwords">
                        <h1 className='item-center  font-bold text-green-800 flex justify-center my-8 text-2xl'>Your Passwords : </h1>
                        {
                            passwordArray.length === 0 && <div> No Passowrds </div>
                        }
                        {
                            passwordArray.length != 0 && <div className="max-h-[400px] overflow-y-auto no-scrollbar"> <table className="table-auto  w-full rounded-xl overflow-hidden">
                                <thead className=' bg-green-800 text-white'>
                                    <tr>
                                        <th>Website URL</th>
                                        <th>User ID</th>
                                        <th>Password</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody className='bg-green-100'>
                                    {
                                        passwordArray.map((item, index) => {
                                            return <tr key={index}>
                                                <td className='text-center py-1 border border-white'>
                                                    <div className="flex items-center justify-between px-2">

                                                        <a href={item.site} target='_blank' rel="noopener noreferrer">
                                                            {item.site}
                                                        </a>

                                                        <img
                                                            src="icons/copy.png"
                                                            alt="copy"
                                                            className="w-4 h-4 cursor-pointer  "
                                                            onClick={() => copyText(item.password)}
                                                        />

                                                    </div>
                                                </td>
                                                <td className='text-center py-1 border border-white'>
                                                    <div className="flex items-center justify-between px-2" >
                                                        {item.user}
                                                        <img src="icons/copy.png" alt="copy" className="w-4 h-4 cursor-pointer " onClick={() => copyText(item.password)} />
                                                    </div>
                                                </td>

                                                <td className='text-center py-1 border border-white'>
                                                    <div className="flex items-center justify-between px-2" >
                                                        {item.password}
                                                        <img src="icons/copy.png" alt="copy" className="w-4 h-4 cursor-pointer " onClick={() => copyText(item.password)} />
                                                    </div>
                                                </td>
                                                <td className='text-center py-1 border border-white'>
                                                    <div className="flex items-center justify-between px-2" >
                                                        <img src="icons/delete.png" className="w-4 h-4 cursor-pointer " alt="edit" onClick={() => { deletePassword(item.id) }} />

                                                        <img src="icons/edit.png" className="w-4 h-4 cursor-pointer " alt="edit" onClick={() => { editPassword(item.id) }} />
                                                    </div>
                                                </td>

                                            </tr>

                                        })
                                    }


                                </tbody>
                            </table>
                            </div>


                        }

                    </div>


                </div>
            </div>


        </>
    )
}

export default Manager
