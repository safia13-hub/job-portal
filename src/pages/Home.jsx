import SearchBar from "../components/SearchBar";
import JobCard from "../components/JobCard";

import { useState } from "react";





const jobs=[
   {
      id:1,
      Title:"front-end developer",
      location:"karachi",
      company:"Ibex",
      type:"part-time",

   },

   {
      id:2,
      Title:"back-end developer",
      location:"Haiderabad",
      company:"Ibex",
      type:"full-time",

   },

{
      id:3,
      Title:"Mern-Stack developer",
      location:"karachi",
      company:"Ibex",
      type:"Remote",

   },
   {
      id:4,
      Title:"front-end developer",
      location:"haiderabad",
      company:"Ibex",
      type:"part-time",

   },
{
      id:5,
      Title:"full-stack developer",
      location:"karachi",
      company:"Ibex",
      type:"full-time",

   },
{
      id:6,
      Title:"UI/UX designer",
      location:"Sukkur",
      company:"Ibex",
      type:"part-time",

   },
{
      id:7,
      Title:"sofware Developer",
      location:"karachi",
      company:"Ibex",
      type:"part-time",

   },
{
      id:8,
      Title:"web developer",
      location:"Haiderabad",
      company:"Ibex",
      type:"part-time",

   },


   {
      id:9,
      Title:"back-end developer",
      location:"sukkur",
      company:"Ibex",
      type:"part-time",

   },



];




const Home=()=>{


   const [search,setSearch]=useState("");
   const [location,setLocation]=useState("");

  const filteredJobs= jobs.filter((job)=>
      job.Title.toLowerCase().includes(search)
   &&
      job.location.toLowerCase().includes(location)
   );


   return(
      <div className="min-h-screen bg-gray-100 p-6">
         <h1 className="text-2xl font-bold text-gray-800 text-center mb-6">Find Your Dream job</h1>

<div className="mb-6">
<SearchBar search={search} setSearch={setSearch} location={location} setLocation={setLocation}/>
</div>


{filteredJobs.length===0 ?(
      <p className="text gray-500 text-lg  text-center mt-10">No match found</p>
   ):(

<div className="grid grid-cols-1  md:grid-cols-2  lg:grid-cols-3 gap-4">

   


{filteredJobs.map((job)=>(
   <JobCard key={job.id} job={job}/>

      
))}
   
</div>
   )}
      </div>
   );

};
export default Home;