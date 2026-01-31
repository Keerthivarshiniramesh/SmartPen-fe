import React, { useContext, useEffect, useMemo, useState } from 'react'
import { DContext } from '../../context/Datacontext'
import CustomApexChart from '../blocks/LiveChart'
import { THINGSPEAK_URL } from '../../utils/ThinkSpeak'
import { fetchStudentsData } from '../../utils/Students'
import {
    BoltIcon,
    ArrowUpIcon,
    ArrowPathIcon,
    ArrowsRightLeftIcon
} from "@heroicons/react/24/outline"
import { SensorCard } from './SensorCard'
import { fetchParticularStudentData } from '../../utils/Institutions'

export const StudentDashboard = () => {
    const { controls, BeURL, currentUser } = useContext(DContext)

    const [motorRate, setMotorRate] = useState({
        f1: [], f2: [], f3: [], f4: [], f5: [], f6: [],

        xAxis: []
    });
    const [student, setStudent] = useState([])

    useEffect(() => {
        if (!THINGSPEAK_URL) return;

        const fetchData = async () => {
            const res = await fetch(THINGSPEAK_URL);
            const data = await res.json();
            if (!data.feeds?.length) return;

            const x = [];
            const ySeries = {
                f1: [], f2: [], f3: [], f4: [], f5: [], f6: []
            };

            let latest = Array(13).fill(0);

            data.feeds.forEach(feed => {
                // ✅ always push X
                x.push(new Date(feed.created_at).getTime());

                if (feed.field2) {
                    latest = feed.field2.split(',').map(Number);
                }

                // ✅ push ONE Y per X per series
                ySeries.f1.push(latest[0] ?? null);
                ySeries.f2.push(latest[1] ?? null);
                ySeries.f3.push(latest[2] ?? null);
                ySeries.f4.push(latest[3] ?? null);
                ySeries.f5.push(latest[4] ?? null);
                ySeries.f6.push(latest[5] ?? null);
            });

            setMotorRate({
                f1: ySeries.f1,
                f2: ySeries.f2,
                f3: ySeries.f3,
                f4: ySeries.f4,
                f5: ySeries.f5,
                f6: ySeries.f6,

                xAxis: x.slice(-100)
            });
        };

        fetchData();
        const id = setInterval(fetchData, 5000);
        return () => clearInterval(id);
    }, []);

        useEffect(() => {
            if (!THINGSPEAK_URL || !currentUser.id) return;
    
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
                    if (Number(feed.field4) !== Number(currentUser.id)) return;
    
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
        }, [currentUser.id]);

    useEffect(() => {
        if (!BeURL) return
        const fetchStudentData = async () => {
        
             await fetchStudentsData({ BeURL, setStudent }) 
        }
        fetchStudentData()

    }, [BeURL])


    const mainChartData = [
        { seriesName: 'AX', 'x-axis': motorRate.xAxis, 'y-axis': motorRate.f1 },
        { seriesName: 'Aj', 'x-axis': motorRate.xAxis, 'y-axis': motorRate.f2 },
        { seriesName: 'AZ', 'x-axis': motorRate.xAxis, 'y-axis': motorRate.f3 },
        { seriesName: 'GX', 'x-axis': motorRate.xAxis, 'y-axis': motorRate.f4 },
        { seriesName: 'GJ', 'x-axis': motorRate.xAxis, 'y-axis': motorRate.f5 },
        { seriesName: 'GZ', 'x-axis': motorRate.xAxis, 'y-axis': motorRate.f6 },
    ];

    console.log("Fetch Student Data:", student)


    return (
        <div className="px-3 md:px-10 py-6 bg-blue-50">
            {/* MAIN CARD */}
            <div className="bg-white border rounded-2xl shadow-lg p-6 space-y-6">
                {/* HEADER */}
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-bold text-gray-700">
                        Gyroscope Sensor
                    </h2>
                    <span className="text-sm px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-medium">
                        Live Data
                    </span>
                </div>
                {/* CONTENT */}
                <div className="flex flex-col lg:flex-row gap-6">

                    <div className="lg:w-[30%] bg-gray-50 border rounded-xl p-4">
                        <h3 className="text-sm font-semibold text-gray-600 mb-4 uppercase">
                            Sensor Metrics
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { label: 'AX', value: motorRate.f1.at(-1) },
                                { label: 'Aj', value: motorRate.f2.at(-1) },
                                { label: 'AZ', value: motorRate.f3.at(-1) },
                                { label: 'GX', value: motorRate.f4.at(-1) },
                                { label: 'GJ', value: motorRate.f5.at(-1) },
                                { label: 'GZ', value: motorRate.f6.at(-1) },
                            ].map((item, i) => (
                                <div
                                    key={i}
                                    className="bg-white rounded-xl shadow-md border-l-4 border-teal-500 p-4 hover:shadow-md transition"
                                >
                                    <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                                    <p className="text-2xl font-bold text-gray-800">
                                        {item.value}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT – CHART */}
                    <div className="lg:w-[70%] bg-white border rounded-xl shadow-md p-4">
                        <h3 className="text-sm font-semibold text-gray-600 mb-2 uppercase">
                            Sensor Signal (AX – GZ)
                        </h3>

                        <CustomApexChart
                            data={mainChartData}
                            title="Gyroscope"
                            lineStyle="straight"
                            lineWidth={2}
                            chartType="line"
                            controls={controls}
                        />
                    </div>
                </div>

            </div>
            {/* Cards */}
            <div className="bg-white border rounded-2xl shadow-lg p-6 space-y-6 mt-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                    <SensorCard
                        icon={BoltIcon}
                        label="Pressure"
                        value={student.force}
                        unit="N"
                        color="blue"
                    />
                    <SensorCard
                        icon={ArrowUpIcon}
                        label="Pitch"
                        value={student.pitch}
                        unit="°"
                        color="purple"
                    />
                    <SensorCard
                        icon={ArrowPathIcon}
                        label="Roll"
                        value={student.roll}
                        unit="°"
                        color="green"
                    />
                    <SensorCard
                        icon={ArrowsRightLeftIcon}
                        label="Yaw"
                        value={student.yaw}
                        unit="°"
                        color="orange"
                    />


                </div>
            </div>
        </div>
    )
}
