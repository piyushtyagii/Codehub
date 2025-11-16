import { styles } from '@/app/styles/style';
import React, { FC } from 'react'
import { AddCircleOutline } from '@mui/icons-material';
import toast from 'react-hot-toast';
type Props = {
    benefits:{title:string}[];
    setBenefits:(benefits:{title:string}[])=> void;
    preRequisites:{title:string}[];
    setPreRequisites:(preRequisites:{title:string}[])=> void;
    active:number;
    setActive:React.Dispatch<React.SetStateAction<number>>
}

const CourseData:FC<Props> = ({
    benefits,
    setBenefits,
    preRequisites,
    setPreRequisites,
    active,
    setActive
}) => {
    const handleBenefitChange = (index:number,value:any)=>{
      const updatedBenefits = benefits.map((benefit, i) =>
    i === index ? { ...benefit, title: value } : benefit
  );
  setBenefits(updatedBenefits);
    }
    const handlePreRequisiteChange = (index:number,value:any)=>{
        const updatedpreRequisites =  preRequisites.map((preRequisite, i) =>
    i === index ? { ...preRequisite, title: value } : preRequisite
  );
        setPreRequisites(updatedpreRequisites);
    }
    const handleAddBenefits = ()=>{
        setBenefits([...benefits , {title:""}]);
    }
    const handleAddPreRequisites = ()=>{
        setPreRequisites([...preRequisites,{title:""}]);
    }
    const prevButton = ()=>{
        setActive(active-1);
    }
    const nextButton = ()=>{
        if(benefits[benefits.length - 1]?.title !== "" && preRequisites[preRequisites.length-1]?.title !== ""){
            console.log(benefits,preRequisites)
            setActive(active+1);

        }else{
            toast.error("Please fill all the fields");
        }
    }
  return (
    <div className='w-[80%] m-auto mt-24 block'>
        <div>
            <label htmlFor="email" className={`${styles.input} text-[20px]`}>What are the benefits for students in this course?</label>
            <br/>
            {
                benefits.map((benefit:any,index:number)=>(
                    <input type="text"
                    key={index}
                    placeholder="You will be able to build scalable websites"
                    required
                    className={`${styles.input} my-2`}
                    value={benefit.title}
                    onChange={(e)=>handleBenefitChange(index,e.target.value)}
                    />
                ))
            }
            <AddCircleOutline 
              style={{margin:"10px 0px",cursor:"pointer",width:"30px"}}
              onClick={handleAddBenefits}
            />
        </div>
        <div>
            <label htmlFor="email" className={`${styles.input} text-[20px]`}>What are the pre Requisites for students in this course?</label>
            <br/>
            {
                preRequisites.map((preRequisite:any,index:number)=>(
                    <input type="text"
                    key={index}
                    placeholder="Basic of HTML, CSS, JS"
                    required
                    className={`${styles.input} my-2`}
                    value={preRequisite.title}
                    onChange={(e)=>handlePreRequisiteChange(index,e.target.value)}
                    />
                ))
            }
            <AddCircleOutline 
              style={{margin:"10px 0px",cursor:"pointer",width:"30px"}}
              onClick={handleAddPreRequisites}
            />
        </div>
        <div className="w-full flex items-center justify-between">
            <div className="w-full 800px:w-[180px] flex items-center justify-center h-[40px] bg-[#37a39a] text-centertext-[#fff] rounded mt-8 cursor-pointer" onClick={()=>{prevButton()}}>Prev</div>
             <div className="w-full 800px:w-[180px] flex items-center justify-center h-[40px] bg-[#37a39a] text-centertext-[#fff] rounded mt-8 cursor-pointer" onClick={()=>{nextButton()}}>Next</div>
        </div>
    </div>
  )
}

export default CourseData