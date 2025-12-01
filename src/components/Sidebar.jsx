import { BookOpen, CircleQuestionMark, CodeXml, Facebook, Instagram, MapPin, UsersRound } from "lucide-react"
import AOS from 'aos';
import { useEffect } from "react";
import 'aos/dist/aos.css';
const Sidebar = () => {
  useEffect(() => {
    AOS.init({
      duration: 1500,
    }
    )
  }, [])
  return (

    <div data-aos="fade-down">
      <div className="relative flex justify-center  h-20 mb-6">
        <div className=" w-[99vw] text-white flex justify-center items-center rounded-2xl backdrop-blur-6xl border-[0.5px] mt-0.5  border-gray-200 
"><CodeXml /></div>

      </div>
      <div >
        <div className="flex list-none gap-4 justify-center  ">
          <li className=" text-gray-300 text-[12px] sm:text-[18px] lg:text-[30px] lg:font-bold flex flex-col items-center font-semibold hover:text-pink-600 hover:scale-110 "><a href=""><CircleQuestionMark size={32} /></a> <span>About</span></li>
          <li className=" text-gray-300 text-[12px] sm:text-[18px] lg:text-[30px] lg:font-bold flex flex-col items-center font-semibold hover:text-pink-600 hover:scale-110"><a href="https://drive.google.com/file/d/131LNGF6Nn5QUvku_gj59Be9ZU0qpsWxl/view?usp=drivesdk"><BookOpen size={32} /></a><span>Curriculumn</span></li>
          <li className=" text-gray-300 text-[12px] sm:text-[18px] lg:text-[30px] lg:font-bold flex flex-col items-center font-semibold hover:text-pink-600 hover:scale-110"><a href="http://l.facebook.com/l.php?u=https%3A%2F%2Fcdn.fbsbx.com%2Fv%2Ft59.2708-21%2F296173982_1439178386595296_5207431425341811637_n.pdf%2FCUET_ETE_Alumni.pdf%3F_nc_cat%3D105%26ccb%3D1-7%26_nc_sid%3D2b0e22%26_nc_ohc%3DWoebLujnYAcQ7kNvwHExfnB%26_nc_oc%3DAdm9Xsg7bfZLvLTnBWhTv0MROY0tOyTDSQGMr9nRfj8HqwYWsKRA9kW0PbTnDKtvKWM%26_nc_zt%3D7%26_nc_ht%3Dcdn.fbsbx.com%26_nc_gid%3Do17JO7h-tpM0aEygCXInig%26oh%3D03_Q7cD3wGseoOoL8CFwj0vrJuvmFTSHrfAy1Q-F_MuL_yxrQyqMw%26oe%3D692D2E27%26dl%3D1&h=AT0-GH_fwV7wLoLA3zOvmMsQ0o7v_7GRAk4oE5ZnOzT-NrUGAmJqGtIIM_Mzj0QJGkdAo2l7KwPIzuaZoU_XjldNr2aeB1_LdvizcYPvtmAuBG2-0ZJGZSzgOaCE8O6rCrOfalb3zNVf6g3A&s=1&log_join_id=3f8eded7-3ec6-4b79-8bb4-c36ab3926a27"><UsersRound size={32} /></a><span>Alumni</span></li>
          <li className=" text-gray-300 text-[12px] sm:text-[18px] lg:text-[30px] lg:font-bold flex flex-col items-center font-semibold hover:text-pink-600 hover:scale-110"><a href="https://maps.app.goo.gl/cGWom8wru6MGEJWD9"><MapPin size={32} /></a><span>Location</span></li>
          <li className=" text-gray-300 text-[12px] sm:text-[18px] lg:text-[30px] lg:font-bold flex flex-col items-center font-semibold hover:text-pink-600 hover:scale-110"><a href=""><Instagram size={32} /></a><span>Instagram</span></li>
          <li className=" text-gray-300 text-[12px] sm:text-[18px] lg:text-[30px] lg:font-bold flex flex-col items-center font-semibold hover:text-pink-600 hover:scale-110"><a href="https://www.facebook.com/share/14Pit5FVhVs/"><Facebook size={32} /></a><span>Facebook</span></li>


        </div>
      </div>

    </div>
  )
}

export default Sidebar