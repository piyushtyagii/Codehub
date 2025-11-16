import React, { FC, useEffect,useState } from "react";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  YAxis,
  LabelList,
} from "recharts";
import Loader from "../../loader/Loader";
import {
  useGetCoursesAnalyticsQuery,
  useGetOrdersAnalyticsQuery,
} from "@/redux/features/analytics/analyticsApi";
import { styles } from "@/app/styles/style";
type Props = {
  isDashboard?: boolean;
};


const OrderAnalytics: FC<Props> = ({ isDashboard }) => {
  const { data, isLoading } = useGetOrdersAnalyticsQuery({});

   const [analyticsData, setAnalyticsData] = useState<any[]>([]);

  useEffect(() => {
    if (data && data.orders?.last12Months) {
      const formattedData = data.orders.last12Months.map((item: any) => ({
        name: item.month, // backend sends { month, count }
        count: item.count,
      }));
      setAnalyticsData(formattedData);
    }
  }, [data]);

  
  console.log("order analytics",analyticsData);
    return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div className={isDashboard ? "h-[30vh]" : "h-screen"}>
          <div
            className={isDashboard ? "mt-[0px] pl-[40px] mb-2" : "mt-[50px] flex flex-col justify-center items-center"}
          >
            <h1
              className={`${styles.title} ${
                isDashboard && "!text-[20px]"
              } px-5 !text-start`}
            >
              Orders Analytics
            </h1>
            {!isDashboard && (
              <p className={`${styles.label} px-5`}>
                Last 12 months analytics data{" "}
              </p>
            )}
          </div>
          <div className={`w-full ${isDashboard?"h-[90%]":"h-full"} flex items-center justify-center`}>
            <ResponsiveContainer width={isDashboard?"100%":"90%"} height={isDashboard?"100%":"50%"} >
                <LineChart
                width={500}
                height={300}
                data={analyticsData}
                margin={{
                    top:5,
                    right:30,
                    left:20,
                    bottom:5,
                }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name"/>
                    <YAxis/>
                    <Tooltip/>
                    {!isDashboard && <Legend/>}
                    <Line type="monotone" dataKey="count" stroke="#82ca9d" />
                </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </>
  );
};

export default OrderAnalytics;
