const JobCard=({job})=>{
   return(
      <div className="bg-white p-4 rpounded-xl shadow-md border border-gray-200
       hover:shadow-md transition duration-300 cursor-pointer">
         <h1 className="text-lg font-semibold text-gray-800 mb-1">{job.Title}</h1>
         <p className="text-gray-600 text-sm mb-2">{job.company}</p>
         <div className="flex justify-between text-sm text-gray-500 mb-3 gap-10">
            <p>{job.location}</p>
            <p>{job.type}</p>

         </div>
         <button className="w-full bg-blue-500  hover:bg-blue-600 text-white py-2 px-5
          rounded-lg transition duration-300">Apply</button>

      </div>
   )
};

export default JobCard;