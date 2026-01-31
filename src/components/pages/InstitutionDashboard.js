import React, { useContext, useEffect, useState } from 'react'
import { DContext } from '../../context/Datacontext'
import { FaEye } from "react-icons/fa"
import { fetchAllStudentsData } from '../../utils/Institutions'
import { useNavigate } from 'react-router-dom'

export default function InstitutionDashboard() {
    const { BeURL } = useContext(DContext)
    const [allStudents, setAllStudents] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        if (!BeURL) return

        const fetchAllStudent = async () => {
            await fetchAllStudentsData({ BeURL, setAllStudents })
        }
        fetchAllStudent()
    }, [BeURL])

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 via-teal-50 to-sky-100 px-4 md:px-10 py-6">

            {/* Glass Container */}
            <div className="
        mx-auto max-w-7xl
        rounded-3xl
        bg-white/60
        backdrop-blur-xl
        shadow-[0_20px_50px_rgba(8,145,178,0.15)]
        ring-1 ring-white/40
        p-6 md:p-10
      ">

                {/* Header */}
                <div className="mb-8">
                    <h2 className="text-2xl md:text-3xl font-semibold text-slate-800">
                        Institution Dashboard
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Monitor students and academic activity in real time
                    </p>
                </div>

                {/* Soft Stats Strip */}
                <div className="
          mb-8 flex flex-wrap gap-8
          rounded-2xl
          bg-white/40
          backdrop-blur-md
          px-6 py-4
          shadow-inner
        ">
                    <div className='flex  items-center justify-around gap-4'>
                        <p className="text-xs text-slate-500">Total Students : </p>
                        <p className="text-xl font-semibold text-slate-800">
                            {allStudents.length}
                        </p>
                    </div>

                   
                </div>

                {/* Glass Table */}
                <div className="
          overflow-hidden
          rounded-2xl
          bg-white/50
          backdrop-blur-lg
          shadow-[0_15px_40px_rgba(0,0,0,0.08)]
        ">
                    <table className="min-w-full border-collapse">
                        <thead className="bg-white/60 backdrop-blur">
                            <tr className="text-slate-600 text-sm">
                                <th className="p-4 font-medium text-center">S.No</th>
                                <th className="p-4 font-medium text-center">Student</th>
                                <th className="p-4 font-medium text-center">Contact</th>
                                <th className="p-4 font-medium text-center">Email</th>
                                <th className="p-4 font-medium text-center">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {allStudents.length > 0 ? (
                                allStudents.map((stu, idx) => (
                                    <tr
                                        key={stu._id}
                                        className="
                      border-t border-white/40
                      hover:bg-white/40
                      transition
                    "
                                    >
                                        <td className="p-4 text-center text-slate-600">
                                            {idx + 1}
                                        </td>

                                        <td className="p-4 font-medium capitalize text-slate-800  text-center">
                                            {stu.fullname || '-'}
                                        </td>

                                        <td className="p-4 text-slate-600 text-center">
                                            {stu.contact || '-'}
                                        </td>

                                        <td className="p-4 text-slate-600 text-center">
                                            {stu.email || '-'}
                                        </td>

                                        <td className="p-4 text-center">
                                            <FaEye
                                                className="
                          mx-auto cursor-pointer
                          text-teal-600
                          hover:text-teal-700
                          hover:scale-110
                          transition
                        "
                                                title="View Student"
                                                onClick={() => navigate(`/student-data/${stu.id}`)}
                                            />
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="p-8 text-center text-slate-500">
                                        No students found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    )
}
