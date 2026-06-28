import { FaSearch } from "react-icons/fa";

const SearchBar=({search, setSearch,location,setLocation})=>{
   return(
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200
       flex flex-col md:flex-row gap-3 mb-2">

         <input type="text" placeholder="search job" value={search} onChange={(e)=>setSearch(e.target.value)}
         className="w-full border border-gray-300 px-3 py-3 outline-none rounded-lg
         focus:border-blue-500"
         />
          <input type="text" placeholder="Location" value={location} onChange={(e)=>setLocation(e.target.value)}
         className="w-full border border-gray-300 px-3 py-3 outline-none rounded-lg
         focus:border-blue-500"
         />
         <button className=" text-white bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-lg w-full md:w-auto">
            <FaSearch className="text-white "/></button>

      </div>
   )
}
 export default SearchBar;