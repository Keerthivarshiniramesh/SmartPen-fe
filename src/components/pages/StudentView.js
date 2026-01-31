import React, { useContext, useEffect, useState } from 'react'
import { DContext } from '../../context/Datacontext'
import CustomApexChart from '../blocks/LiveChart'
import { THINGSPEAK_URL } from '../../utils/ThinkSpeak'
import {
    BoltIcon,
    ArrowUpIcon,
    ArrowPathIcon,
    ArrowsRightLeftIcon
} from "@heroicons/react/24/outline"
import { SensorCard } from './SensorCard'
import { fetchParticularStudentData } from '../../utils/Institutions'
import { useParams } from 'react-router-dom'

export const StudentView = () => {
    const { id } = useParams()
    const { controls, BeURL } = useContext(DContext)

    const [motorRate, setMotorRate] = useState({
        f1: [], f2: [], f3: [], f4: [], f5: [], f6: [],
        xAxis: []
    })
    const [student, setStudent] = useState({})

    /* ---------- LIVE SENSOR DATA ---------- */
    useEffect(() => {
        if (!THINGSPEAK_URL || !id) return;

        const fetchData = async () => {
            const res = await fetch(THINGSPEAK_URL);
            const data = await res.json();
            if (!data.feeds?.length) return;

            const xAxis = [];
            const series = {
                f1: [], f2: [], f3: [],
                f4: [], f5: [], f6: []
            };

            data.feeds.forEach(feed => {
                // 🎯 FILTER BY STUDENT
                if (Number(feed.field4) !== Number(id)) return;

                // skip empty gyro
                if (!feed.field2) return;

                const values = feed.field2.split(',').map(Number);
                if (values.length < 6) return;

                xAxis.push(new Date(feed.created_at).getTime());

                series.f1.push(values[0]);
                series.f2.push(values[1]);
                series.f3.push(values[2]);
                series.f4.push(values[3]);
                series.f5.push(values[4]);
                series.f6.push(values[5]);
            });

            setMotorRate({
                ...series,
                xAxis: xAxis.slice(-100) // last 100 points
            });
        };

        fetchData();
        const ids = setInterval(fetchData, 5000);
        return () => clearInterval(ids);
    }, [id]);

    /* ---------- STUDENT DATA ---------- */
    useEffect(() => {
        if (!BeURL) return
        fetchParticularStudentData({ BeURL, setStudent, id })
    }, [BeURL, id])

    const mainChartData = [
        { seriesName: 'AX', 'x-axis': motorRate.xAxis, 'y-axis': motorRate.f1 },
        { seriesName: 'AJ', 'x-axis': motorRate.xAxis, 'y-axis': motorRate.f2 },
        { seriesName: 'AZ', 'x-axis': motorRate.xAxis, 'y-axis': motorRate.f3 },
        { seriesName: 'GX', 'x-axis': motorRate.xAxis, 'y-axis': motorRate.f4 },
        { seriesName: 'GJ', 'x-axis': motorRate.xAxis, 'y-axis': motorRate.f5 },
        { seriesName: 'GZ', 'x-axis': motorRate.xAxis, 'y-axis': motorRate.f6 },
    ]

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 via-teal-50 to-sky-100 px-4 md:px-10 py-6">

            {/* MAIN GLASS CARD */}
            <div className="
        mx-auto max-w-7xl
        rounded-3xl
        bg-white/50
        backdrop-blur-xl
        shadow-[0_25px_60px_rgba(0,0,0,0.12)]
        ring-1 ring-white/40
        p-6 md:p-8
        space-y-8
      ">

                {/* HEADER */}
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl md:text-3xl font-semibold text-slate-800">
                        Gyroscope Sensor
                    </h2>
                    <span className="rounded-full bg-teal-500/20 px-3 py-1 text-xs font-semibold text-teal-700">
                        Live Data
                    </span>
                </div>

                {/* CONTENT */}
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* LEFT – METRICS */}
                    <div className="
            lg:w-[30%]
            rounded-2xl
            bg-white/40
            backdrop-blur-md
            shadow-inner
            p-5
          ">
                        <h3 className="mb-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Sensor Metrics
                        </h3>

                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { label: 'AX', value: motorRate.f1.at(-1) },
                                { label: 'AJ', value: motorRate.f2.at(-1) },
                                { label: 'AZ', value: motorRate.f3.at(-1) },
                                { label: 'GX', value: motorRate.f4.at(-1) },
                                { label: 'GJ', value: motorRate.f5.at(-1) },
                                { label: 'GZ', value: motorRate.f6.at(-1) },
                            ].map((item, i) => (
                                <div
                                    key={i}
                                    className="
                    rounded-xl
                    bg-white/70
                    backdrop-blur
                    p-4
                    shadow-sm
                  "
                                >
                                    <p className="text-xs text-slate-500">{item.label}</p>
                                    <p className="mt-1 text-xl font-semibold text-slate-800">
                                        {item.value ?? '-'}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT – CHART */}
                    <div className="
            lg:w-[70%]
            rounded-2xl
            bg-white/60
            backdrop-blur-md
            shadow-[0_15px_40px_rgba(0,0,0,0.08)]
            p-4
          ">
                        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Sensor Signal (AX – GZ)
                        </h3>

                        <CustomApexChart
                            data={mainChartData}
                            title="Gyroscope"
                            chartType="line"
                            lineStyle="smooth"
                            lineWidth={2}
                            controls={controls}
                        />
                    </div>
                </div>
            </div>

            {/* SENSOR CARDS */}
            <div className="
        mx-auto max-w-7xl
        mt-8
        rounded-3xl
        bg-white/50
        backdrop-blur-xl
        shadow-[0_20px_50px_rgba(0,0,0,0.12)]
        ring-1 ring-white/40
        p-6
      ">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <SensorCard icon={BoltIcon} label="Pressure" value={student.force} unit="N" color="blue" />
                    <SensorCard icon={ArrowUpIcon} label="Pitch" value={student.pitch} unit="°" color="purple" />
                    <SensorCard icon={ArrowPathIcon} label="Roll" value={student.roll} unit="°" color="green" />
                    <SensorCard icon={ArrowsRightLeftIcon} label="Yaw" value={student.yaw} unit="°" color="orange" />
                </div>
            </div>

        </div>
    )
}
