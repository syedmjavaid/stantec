import React, { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Brush,
} from "recharts";

const Home = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleFileUpload = async (e) => {
       const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        setLoading(true);
        try {
        const res = await fetch("/api/excelUpload", {
            method: "POST",
            body: formData, // browser sets multipart headers automatically
        });

        if (!res.ok) {
            throw new Error("Upload failed");
        }

        const json = await res.json();
        console.log(json)
        setData(json);
        } catch (err) {
        console.error(err);
        alert("Upload failed");
        } finally {
        setLoading(false);
        }
    };



    return (
        <div>
            <div className="p-6 space-y-6">
                {/* Upload Button */}
                <label className="inline-block cursor-pointer rounded-xl bg-blue-600 px-6 py-3 text-white font-medium hover:bg-blue-700">
                    Upload Excel
                    <input
                    type="file"
                    accept=".xlsx,.xls"
                    onChange={handleFileUpload}
                    className="hidden"
                    />
                </label>

                {loading && <p>Processing...</p>}

                {/* Chart */}
                {data.length > 0 && (
                    <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="x" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="y" />
                        </LineChart>
                    </ResponsiveContainer>
                    </div>
                )}
                </div>
        </div>
    );
};

export default Home;