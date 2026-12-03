import { useEffect,useState } from 'react';
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import SecNavbar from '../components/SecNavbar';
import { useParams } from 'react-router-dom';
import getEnvironment from '../getenvironment';
import axios from 'axios';
import { externalLink } from '../components/AboutNews';
function CommonNews() {
     const [apiUrl, setApiUrl] = useState(null);
    useEffect(() => {
        // Fetch the environment URL
        getEnvironment().then(url => setApiUrl(url));
    }, []);    const  {newsid}  = useParams();
    const [data,setData]=useState("");


    useEffect(() => {
        window.scrollTo(0, 0);
        console.log(newsid);
        if (apiUrl) {
        axios.get(`${apiUrl}/conferencemodule/announcements/${newsid}`, {
            withCredentials: true
        })
            .then(res => {
                // An announcement that points at a file (e.g. a PDF) has no page
                // of its own: send anyone who lands here straight to the file.
                const href = externalLink(res.data?.link);
                if (href) {
                    window.location.replace(href);
                    return;
                }
                setData(res.data);
                console.log(res.data);
            })
            .catch(err => console.log(err))
      }}, [apiUrl]);

    return (
        <>
      <div className="fixed top-0 w-screen z-40 "> 
      <Navbar />      
      </div>
      <SecNavbar />

      <div className=" bg-white container max-w-7xl mx-auto px-5 sm:px-10  lg:px-8 mt-[58px] lg:mt-[10px] min-h-[300px] pb-5">
                <div className="w-full mx-auto  md:w-[700px] px-4 lg:w-full" >
                    <p className="text-2xl font-sans font-bold mb-5  text-gray-950 underline ">
                    {data.title} </p>
                    <p className="text-base  text-justify font-sans font-base text-gray-800">
                    
                     <div dangerouslySetInnerHTML={{__html:data.description}}/> 

                    </p>

                </div>
            </div>
            <Footer />
        </>
    )
}

export default CommonNews
