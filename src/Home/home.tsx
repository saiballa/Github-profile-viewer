import React,{ useState, type SyntheticEvent} from "react";
import type { ReposList, UserData } from "../types/types";
import axios from "axios";

const Home:React.FC=()=>{

    const [userInput,setUserInput] = useState<string>("");
    const [loader,setLoader] = useState<boolean>(false);
    const [error,setError] = useState<boolean>(false);
    const [userData,setUserData] = useState<UserData>({
        name:null,
       avatar_url:null,
       followers:null,
       bio:null,
    });
    const [userRepoList,setUserRepoList] = useState<ReposList>([])

    const handleOnchange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        setUserInput(e.target.value);
    }

    const handleSubmit=async (e:SyntheticEvent)=>{
        e.preventDefault();
        setError(false);
        setLoader(true);
        try {
            const response = await axios.get(`https://api.github.com/users/${userInput}`);
            const repoListData = await axios.get(`https://api.github.com/users/${userInput}/repos`);
            setUserData({
                name:response.data?.login,
                avatar_url:response.data?.avatar_url,
                followers:response.data?.followers,
                bio:response.data?.bio,
            });
            setUserRepoList([...repoListData?.data]);
            setLoader(false);
        } catch (error) {
            setUserRepoList([]);
            setUserData({
                name:null,
                avatar_url:null,
                followers:null,
                bio:null,
            })
            setLoader(false);
            setError(true);
            console.log(error);
        }

    }

   return (
    <div className="bg-gray-100 p-10 min-h-screen">
        <div className="flex justify-center items-center mb-5">
            <h1 className="font-bold text-5xl">GitHub</h1>
            <div>
                <img src="/github.png" alt="image" className="w-10 h-10" />
            </div>
        </div>
      <div className="w-full max-w-5xl bg-white shadow-lg rounded-2xl p-6 mx-auto">
        
        
        <form className="flex gap-3 mb-6">
          <input
            type="text"
            value={userInput}
            onChange={(e) => handleOnchange(e)}
            placeholder="Enter GitHub username..."
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handleSubmit}
            className="bg-blue-500 text-white px-5 py-2 rounded-lg cursor-pointer hover:bg-blue-600 transition"
          >
            Search
          </button>
        </form>

        
          <div className="space-y-6">
            
            
            <div className="flex justify-between items-center gap-4 pb-4">
              <div>
                <h2 className="text-xl font-semibold">
                  {userData.name || "No Name"}
                </h2>
                <p className="text-gray-600">
                  Followers: {userData.followers ?? 0}
                </p>
                <p className="text-sm text-gray-500">
                  {userData.bio || "No bio available"}
                </p>
              </div>
              <div>
                {userData.avatar_url && (
                <img
                  src={userData.avatar_url}
                  alt="avatar"
                  className="w-20 h-20 rounded-full"
                />
              )}
              </div>
            </div>

            
        <div className="mt-6">
  <h3 className="text-xl font-bold mb-4 text-gray-800">
     Repositories
  </h3>

  <div>
    {loader ? (
        <div className="flex items-center justify-center min-h-screen">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
    ) : null}
  </div>

  <div>
    {error ? (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">Something went wrong.</span>
        </div>
    ) : null}
  </div>

  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
    {userRepoList.map((item) => (
      <div
        key={item.id}
        className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
      >
        <h4 className="text-lg font-semibold text-gray-900 mb-2 truncate">
          {item.name}
        </h4>

        <div className="flex justify-between text-sm text-gray-600 mt-3">
          <div className="flex items-center gap-1">
            Watchers:  <span>{item.watchers}</span>
          </div>
          <div className="flex items-center gap-1">
            Forks: <span>{item.forks}</span>
          </div>
        </div>

        <div className="border-t my-3"></div>

        <a
          href={item.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 text-sm font-medium hover:underline"
        >
          View Repository →
        </a>
      </div>
    ))}
  </div>
</div>

    </div>
        
      </div>
    </div>
  );
}

export default Home;