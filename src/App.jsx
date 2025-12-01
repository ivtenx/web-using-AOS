import { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar";
import Particles from "./components/Particles";
import ElectricBorder from "./components/ElectricBorder";
import Etefamily from "./components/etefamily";
import LogoLoop from "./components/LogoLoop";

import AOS from "aos";
import "aos/dist/aos.css"; // important

import { FaPython, FaCuttlefish } from "react-icons/fa";
import { SiOpenai } from "react-icons/si";
import { MdSearch } from "react-icons/md";
import { Copyright } from "lucide-react";

const techLogos = [
  { node: <FaPython />, title: "Python", href: "https://www.python.org" },
  { node: <SiOpenai />, title: "ChatGPT", href: "https://openai.com/chatgpt" },
  { node: <FaCuttlefish />, title: "C Language", href: "https://en.wikipedia.org/wiki/C_(programming_language)" },
  { node: <MdSearch />, title: "DeepSeek", href: "https://www.deepseek.com" },
];

const GUYS = [
  { name: 'MOUMITA ROY AWISHI', id: '2408001' },
  { name: 'INTIZARA ISLAM', id: '2408002' },
  { name: 'SOUMITRO HALDER', id: '2408003' },
  { name: 'FAHMIDA RAHMAN LIZA', id: '2408004' },
  { name: 'SABBIR RAFI HAWLADER', id: '2408005' },
  { name: 'FAIRUZ NAWAR', id: '2408006' },
  { name: 'MOKTADIR ABADIN', id: '2408007' },
  { name: 'MOHAMMED YEAZDAN IQBAL', id: '2408008' },
  { name: 'MD. RIYAD HOSSAN SHIAM', id: '2408009' },
  { name: 'ISRAT JAHAN', id: '2408010' },
  { name: 'SHADIA JAHAN PROVA', id: '2408011' },
  { name: 'SAYED SAFWAN QAYUM', id: '2408012' },
  { name: 'MANJURUL ELAHI TANJIL', id: '2408013' },
  { name: 'RIDANUL ISLAM NORIAN', id: '2408014' },
  { name: 'MD. JUNAYD RAHMAN', id: '2408015' },
  { name: 'MOHAMMAD AFFEF CHOWDHURY', id: '2408016' },
  { name: 'SUSMOY BHOWMIK', id: '2408017' },
  { name: 'MD. ABDUR RAKIB MIA', id: '2408018' },
  { name: 'MD. NAFIS AHMED', id: '2408019' },
  { name: 'NABILA MAZUMDER', id: '2408020' },
  { name: 'ITTISAIFUL AZIM', id: '2408021' }, { name: 'RAIYAN FERDOUS', id: '2408022' },
  { name: 'IFTEKHER BIN SIDDIQUE', id: '2408023' },
  { name: 'SHOUMEN BISWAS', id: '2408024' },
  { name: 'ASHRAFUL ALAM RAIHAN', id: '2408025' },
  { name: 'TANVIR SULTAN AFIF', id: '2408026' },
  { name: 'MST. ANIKA AKTER NABA', id: '2408027' },
  { name: 'MD. ISMAIL HOSSAIN', id: '2408028' },
  { name: 'MD. MOHAIMIN JOY', id: '2408029' },
  { name: 'ISBAD MAHAMUD', id: '2408030' },
  { name: 'JUNAED ABR EHAD', id: '2408031' },
  { name: 'MD. ARIFUL HAQUE RION', id: '2408032' },
  { name: 'MUHAMMAD EHSANULLAH', id: '2408033' },
  { name: 'AMRIN TAHRIM', id: '2408034' },
  { name: 'PARTHO PROTIM SHEEL', id: '2408035' },
  { name: 'MD. MINHAZ UDDIN CHOWDHURY', id: '2408036' },
  { name: 'TANISHA JANNAT', id: '2408037' },
  { name: 'MAHIR LABIB', id: '2408038' },
  { name: 'MD. KHALID MAHMUD BORNO', id: '2408039' },
  { name: 'MD. MEHEDI HASAN APU', id: '2408040' },
  { name: 'GOURAB BARUA', id: '2408041' },
  { name: 'TASNOVA NUR', id: '2408042' },
  { name: 'ABDULLAH AHNAF MUTTAKI', id: '2408043' },
  { name: 'MD. RASHED', id: '2408044' }, { name: 'A. S SAFOUAN', id: '2408045' },
  { name: 'MOHAMMAD MENHAZUL AKBAR', id: '2408046' },
  { name: 'MD. SABBIR AHMMED', id: '2408047' },
  { name: 'GOLAM RABBI', id: '2408048' },
  { name: 'MOHSINA BINTE MANNAN', id: '2408049' },
  { name: 'PRIYANKA RANI SARKAR MOULI', id: '2408050' },
  { name: 'MD. HASANUL BANNA', id: '2408051' },
  { name: 'MD. YAZ UDDIN BHUIYAN', id: '2408052' },
  { name: 'MD. ABDULLAH AL SHIFAT', id: '2408053' },
  { name: 'MD. TANVIR AHMMED', id: '2408054' },
  { name: 'EKBAL MAHMUD', id: '2408055' },
  { name: 'MOHAMMAD ABU NEHAL', id: '2408056' },
  { name: 'METHELA MOSTOFA', id: '2408057' },
  { name: 'BEYAN BIN S. M. PAVEL', id: '2408058' },
  { name: 'NUR-UR-RAHMAN', id: '2408059' },
  { name: 'MD. ABU ARAF', id: '2408060' },
  { name: 'BISHWA MITRA CHAKMA', id: '2408061' }


];

const App = () => {
  const [search, setSearch] = useState("");

  const normalize = (str) => str.toLowerCase().trim();

  const filteredMembers = GUYS.filter(
    (member) =>
      normalize(member.name).includes(normalize(search)) ||
      normalize(member.id).includes(normalize(search))
  );

  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);

  return (
    <div className="overflow-hidden relative">
      <div className="absolute inset-0 -z-10">
        <Particles
          particleColors={["#ffffff", "#ffffff"]}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover={true}
          alphaParticles={false}
          disableRotation={false}
        />
      </div>


      <Sidebar />

      <div className="mt-8 px-4">
        <ElectricBorder color="white" speed={1} chaos={0.5} thickness={2} style={{ borderRadius: 16 }}>
          <div>
            <Etefamily />
          </div>
        </ElectricBorder>
      </div>

      <div className="flex justify-center mt-10" data-aos="zoom-out">
        <input
          type="search"
          placeholder="Search by Name or ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className=" w-full max-w-[93vw] bg-gray-200 text-black px-4 py-2 rounded-xl shadow placeholder:text-center "
        />
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-6 mt-8 px-4 pb-20 text-center  text-[12px]">
        {filteredMembers.length > 0 ? (
          filteredMembers.map((member) => (
            <div
              key={member.id}
              className="p-4 rounded-lg bg-gray-300 shadow hover:shadow-lg transition cursor-pointer"
              data-aos="zoom-in"
            >
              <p className="font-semibold text-gray-800">{member.name}</p>
              <p className="text-pink-600 text-sm">{member.id}</p>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-pink-600">No eteGUYS found.</p>
        )}
      </div>

      <div className="text-pink-600 py-10">
        <LogoLoop
          logos={techLogos}
          speed={120}
          direction="left"
          logoHeight={24}
          gap={40}
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          fadeOutColor="#1A1A1A"
          ariaLabel="Technology partners"
          font="#ffffff"
        />
      </div>
      <div className="text-white flex justify-center gap-1">
        <Copyright /><span className="font-extralight font-sans">ETE 24 .All rights reserved. Developed by </span> <span><a href="https://www.instagram.com/ivtenx?igsh=MXg0OHlhZzZsazhyZw==" className="text-pink-600 font-bold "> IVTEN</a></span>
      </div>
    </div>

  );
};

export default App;