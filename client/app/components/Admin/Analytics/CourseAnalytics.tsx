import React, { useEffect,useState } from 'react'
import {
    BarChart,
    Bar,
    ResponsiveContainer,
    XAxis,
    Label,
    YAxis,
    LabelList
} from "recharts"
import Loader from '../../loader/Loader'
import { useGetCoursesAnalyticsQuery } from '@/redux/features/analytics/analyticsApi'
import { styles } from '@/app/styles/style'
type Props = {
    isDashboard?:boolean;
}

const CourseAnalytics = (props: Props) => {
    const {data,isLoading} = useGetCoursesAnalyticsQuery({});

    const [analyticsData, setAnalyticsData] = useState<any[]>([]);

  useEffect(() => {
    if (data && data.courses?.last12Months) {
      const formattedData = data.courses.last12Months.map((item: any) => ({
        name: item.month, // backend sends { month, count }
        count: item.count,
      }));
      setAnalyticsData(formattedData);
    }
  }, [data]);

   console.log("course anakytics",analyticsData);

   const minValue=0;
  return (
   <>
   {isLoading ? (<Loader/>):(
    <div className="h-screen">
        <div className="mt-[50px] flex flex-col justify-center items-center">
            <h1 className={`${styles.title} px-5 !text-start`}>
                Courses Analytics
            </h1>
            <p className={`${styles.label} px-5`}>
                Last 12 months analytics data{" "}
            </p>
        </div>

        <div className="w-full h-[90%] flex items-center justify-center">
            <ResponsiveContainer width="90%" height="50%">
                <BarChart width={150} height={300} data={analyticsData} >
                    <XAxis dataKey="name">
                        <Label offset={0} position="insideBottom" />
                    </XAxis>
                    <YAxis domain={[minValue,'auto']} />
                    <Bar dataKey="count" fill="#3faf82">
                        <LabelList dataKey="count" position="top" />
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    </div>
   )}
   </>
  )
}

export default CourseAnalytics