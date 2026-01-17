import JobCard from "./components/Jcard";

export default function App() {

  const cards = [
    {
      logo: "https://imgs.search.brave.com/bZ-lYSs5AZc6gHsaH6wLDsUjiWKN5s2auLRVQlw_6bM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzAyLzk0LzUxLzg5/LzM2MF9GXzI5NDUx/ODk0MF9GQmZ3Wncz/MEhuV0JWOXB6RHA2/RUV2OXUxODVKTDZY/US5qcGc",
      company: "Amazon",
      time: "2 days ago",
      title: "Frontend Developer",
      tags: ["React", "Tailwind", "Remote"],
      salary: "₹12 LPA",
      location: "Bangalore",
    },
    {
      logo: "https://imgs.search.brave.com/jkbMhUzFlfiqzmU4cnbqA5ScYzzLfJqTT1pJXORG2CM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMzUv/NzQ2LzA1Ni9zbWFs/bC9nb29nbGUtYXBw/LWxvZ28taW4tYmln/LXN1ci1zdHlsZS0z/ZC1yZW5kZXItaWNv/bi1kZXNpZ24tY29u/Y2VwdC1lbGVtZW50/LWlzb2xhdGVkLXRy/YW5zcGFyZW50LWJh/Y2tncm91bmQtZnJl/ZS1wbmcucG5n",
      company: "Google",
      time: "1 day ago",
      title: "UI Engineer",
      tags: ["UI/UX", "Figma", "React"],
      salary: "₹15 LPA",
      location: "Hyderabad",
    },
    {
      logo: "https://imgs.search.brave.com/QpQQaUkD0bIAekvPR1Y9cIRFHxNbH1rwZlIsi2kz2D4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTUv/MjEwLzg5MC9zbWFs/bC9tZXRhLWxvZ28t/c3F1YXJlLXJvdW5k/ZWQtbWV0YS1sb2dv/LW1ldGEtbG9nby1m/cmVlLWRvd25sb2Fk/LWZyZWUtcG5nLnBu/Zw",
      company: "Meta",
      time: "3 days ago",
      title: "Software Engineer",
      tags: ["JavaScript", "Node", "React"],
      salary: "₹18 LPA",
      location: "Remote",
    },


    {
  logo: "https://imgs.search.brave.com/HOsu_Xp5ZmWdcqfm1dQYqJ9-HSe8NfsCIJ85rCauOlc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjgv/MzM5Lzk2Mi9zbWFs/bC9taWNyb3NvZnQt/aWNvbi1sb2dvLXN5/bWJvbC1mcmVlLXBu/Zy5wbmc",
  company: "Microsoft",
  time: "4 days ago",
  title: "Full Stack Developer",
  tags: ["React", "Node", "Azure"],
  salary: "₹20 LPA",
  location: "Hyderabad",
},
{
  logo: "https://imgs.search.brave.com/17Z08VaemRypEXW6ZoaC2OUFu3e5iT08tP7EURsEw9Q/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9mYWJy/aWticmFuZHMuY29t/L3dwLWNvbnRlbnQv/dXBsb2Fkcy9BZG9i/ZS1Mb2dvLUhpc3Rv/cnktNC0xMjAweDc1/MC5wbmc",
  company: "Adobe",
  time: "6 days ago",
  title: "UI/UX Engineer",
  tags: ["Figma", "Design Systems", "React"],
  salary: "₹18 LPA",
  location: "Noida",
},
{
  logo: "https://imgs.search.brave.com/ishIP3wcqrPzaSwfc-NsgIvXMOZKOjWAG9LvBwhRYFA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzdiLzgw/L2IzLzdiODBiMzI3/Njg2NmYyMjU4YjU3/MGFhNmMwN2U1NGNh/LmpwZw",
  company: "Tesla",
  time: "1 week ago",
  title: "Frontend Engineer",
  tags: ["React", "Three.js", "Performance"],
  salary: "₹22 LPA",
  location: "Remote",
},
{
  logo: "https://imgs.search.brave.com/JEdVzugOatmXw7GDMPj2lPUKvEiC6QMHF_OKl-LDsCM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93MC5w/ZWFrcHguY29tL3dh/bGxwYXBlci8zODQv/NjI0L0hELXdhbGxw/YXBlci1uZXRmbGl4/LWxvZ28tYmxhY2st/bG9nby1uZXRmbGl4/LXByby1yZWQtdGh1/bWJuYWlsLmpwZw",
  company: "Netflix",
  time: "2 days ago",
  title: "UI Engineer",
  tags: ["JavaScript", "Accessibility", "React"],
  salary: "₹25 LPA",
  location: "Remote",
},
{
  logo: "https://imgs.search.brave.com/AEwQUoFc0Fv41H63pNjIcvMNBtSfcKqJ2rOe3BnmQZE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9taXIt/czMtY2RuLWNmLmJl/aGFuY2UubmV0L3By/b2plY3RfbW9kdWxl/cy9tYXhfMTIwMF93/ZWJwLzVmM2Q4MTEw/NjE2MzQ1MS41Zjg5/NzUyOGFhNDFhLmpw/Zw",
  company: "Flipkart",
  time: "3 days ago",
  title: "Frontend Developer",
  tags: ["React", "Redux", "Tailwind"],
  salary: "₹14 LPA",
  location: "Bangalore",
},
{
  logo: "https://upload.wikimedia.org/wikipedia/commons/1/13/Swiggy_logo.png",
  company: "Swiggy",
  time: "5 days ago",
  title: "Web Engineer",
  tags: ["Next.js", "React", "APIs"],
  salary: "₹16 LPA",
  location: "Remote",
},
{
  logo: "https://imgs.search.brave.com/vGfaMoVmE3c6IxUu7OR4ZOpfmDJAVdrHYobJvhe1A6U/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvcHJl/dmlld3MvMDIwLzE5/MC80NzYvbm9uXzJ4/L2luZm9zeXMtbG9n/by1pbmZvc3lzLWlj/b24tZnJlZS1mcmVl/LXZlY3Rvci5qcGc",
  company: "Infosys",
  time: "1 week ago",
  title: "Software Engineer",
  tags: ["Java", "React", "SQL"],
  salary: "₹10 LPA",
  location: "Pune",
},
{
  logo: "https://imgs.search.brave.com/Za_thTcJvihjhP88Znfxph9LaUmOoo8iMQiwjeLRKi0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzNkLzY2/L2Y0LzNkNjZmNGEy/ZGI3MTUyZDQ3NTQy/MTQ4NGYyNzRiYWVl/LmpwZw",
  company: "TCS",
  time: "2 weeks ago",
  title: "Frontend Developer",
  tags: ["React", "Bootstrap", "REST"],
  salary: "₹9 LPA",
  location: "Chennai",
},
{
  logo: "https://imgs.search.brave.com/-aiJvIWsrOpPXFub4qq7M60eGujxVp6YNFUwx013Hdo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9saXF1/aWRkZXNpZ25zLmlu/L3dwLWNvbnRlbnQv/dXBsb2Fkcy8yMDE3/LzA1LzAzLVBheXRt/TG9nby5qcGc",
  company: "Paytm",
  time: "3 days ago",
  title: "UI Developer",
  tags: ["React", "Tailwind", "Performance"],
  salary: "₹13 LPA",
  location: "Noida",
},

  ];

  return (
    <div className="flex justify-center">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3
">
        {cards.map((card, index) => (
          <JobCard key={index} {...card} />
        ))}
      </div>
    </div>
  );
}
