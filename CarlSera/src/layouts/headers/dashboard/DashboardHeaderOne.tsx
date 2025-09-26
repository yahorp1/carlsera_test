"use client"
import Image from "next/image"
import Link from "next/link";
import { usePathname } from 'next/navigation'
import { useUserLevel } from '@/hooks/useUserLevel'
import { useAccessControl } from '@/hooks/useAccessControl'

// import dashboardLogo from "@/assets/images/logo/seralogo.svg";
import dashboardIconActive_1 from "@/assets/images/dashboard/icon/icon_1_active.svg";
import dashboardIcon_1 from "@/assets/images/dashboard/icon/icon_1.svg";
import dashboardIconActive_2 from "@/assets/images/dashboard/icon/icon_2_active.svg";
import dashboardIcon_2 from "@/assets/images/dashboard/icon/icon_2.svg";
import dashboardIconActive_3 from "@/assets/images/dashboard/icon/icon_3_active.svg";
import dashboardIcon_3 from "@/assets/images/dashboard/icon/icon_3.svg";
import dashboardIconActive_4 from "@/assets/images/dashboard/icon/icon_4_active.svg";
import dashboardIcon_4 from "@/assets/images/dashboard/icon/icon_4.svg";
import dashboardIconActive_5 from "@/assets/images/dashboard/icon/icon_5_active.svg";
import dashboardIcon_5 from "@/assets/images/dashboard/icon/icon_5.svg";
import dashboardIconActive_6 from "@/assets/images/dashboard/icon/icon_6_active.svg";
import dashboardIcon_6 from "@/assets/images/dashboard/icon/icon_6.svg";
import dashboardIconActive_7 from "@/assets/images/dashboard/icon/icon_7_active.svg";
import dashboardIcon_7 from "@/assets/images/dashboard/icon/icon_7.svg";
import dashboardIconActive_8 from "@/assets/images/dashboard/icon/icon_8_active.svg";
import dashboardIcon_8 from "@/assets/images/dashboard/icon/icon_8.svg";
import dashboardIconActive_9 from "@/assets/images/dashboard/icon/icon_9_active.svg";
import dashboardIcon_9 from "@/assets/images/dashboard/icon/icon_9.svg";
import dashboardIconActive_10 from "@/assets/images/dashboard/icon/icon_10_active.svg";
import dashboardIcon_10 from "@/assets/images/dashboard/icon/icon_10.svg";
import dashboardIcon_11 from "@/assets/images/dashboard/icon/icon_41.svg";

const DashboardHeaderOne = ({ isActive = false, setIsActive = () => {} }: any) => {
   const pathname = usePathname();
   const { user } = useUserLevel('authorized'); // Default to authorized for demo
   const portfolioAccess = useAccessControl(user.level, 'registered'); // Portfolio requires registered level
   const aiCopilotAccess = user.consultationStatus === 'completed'; // AI Copilot requires completed consultation

   return (
      <aside className={`dash-aside-navbar ${isActive ? "show" : ""}`}>
         <div className="position-relative">
            <div className="logo d-md-block d-flex align-items-center justify-content-between plr bottom-line pb-30">
               <Link href="/dashboard-index">
                  <Image src="/assets/images/logo/seralogo.svg" alt="Sera Capital" width={120} height={40} />
               </Link>
               <button onClick={() => setIsActive(false)} className="close-btn d-block d-md-none"><i className="fa-light fa-circle-xmark"></i></button>
            </div>
            <nav className="dasboard-main-nav pt-30 pb-30 bottom-line">
               <ul className="style-none">
                  {/* Main Dashboard */}
                  <li className="plr"><Link href="/dashboard" className={`d-flex w-100 align-items-center ${pathname === '/dashboard' ? 'active' : ''}`}>
                     <Image src={pathname === '/dashboard' ? dashboardIconActive_1 : dashboardIcon_1} alt="" />
                     <span>Dashboard</span>
                  </Link></li>
                  
                  {/* Investment Properties */}
                  <li className="bottom-line pt-30 lg-pt-20 mb-40 lg-mb-30"></li>
                  <li><div className="nav-title">Investment Properties</div></li>
                  <li className="plr"><Link href="/dashboard/dst-properties" className={`d-flex w-100 align-items-center ${pathname === '/dashboard/dst-properties' ? 'active' : ''}`}>
                     <Image src={pathname === '/dashboard/dst-properties' ? dashboardIconActive_2 : dashboardIcon_2} alt="" />
                     <span>DST Properties</span>
                  </Link></li>
                  <li className="plr"><Link href="/dashboard/reit-properties" className={`d-flex w-100 align-items-center ${pathname === '/dashboard/reit-properties' ? 'active' : ''}`}>
                     <Image src={pathname === '/dashboard/reit-properties' ? dashboardIconActive_3 : dashboardIcon_3} alt="" />
                     <span>REIT Properties</span>
                  </Link></li>
                  
                  {/* Tools & Resources */}
                  <li className="bottom-line pt-30 lg-pt-20 mb-40 lg-mb-30"></li>
                  <li><div className="nav-title">Tools & Resources</div></li>
                  <li className="plr"><Link href="/dashboard/resources" className={`d-flex w-100 align-items-center ${pathname === '/dashboard/resources' ? 'active' : ''}`}>
                     <Image src={pathname === '/dashboard/resources' ? dashboardIconActive_4 : dashboardIcon_4} alt="" />
                     <span>Resources</span>
                  </Link></li>
                  <li className="plr"><Link href="/dashboard/tools" className={`d-flex w-100 align-items-center ${pathname === '/dashboard/tools' ? 'active' : ''}`}>
                     <Image src={pathname === '/dashboard/tools' ? dashboardIconActive_5 : dashboardIcon_5} alt="" />
                     <span>Financial Tools</span>
                  </Link></li>
                  
                  {/* Client Portfolio - Only for registered users and above */}
                  {portfolioAccess.hasAccess && (
                    <li className="plr"><Link href="/dashboard/portfolio" className={`d-flex w-100 align-items-center ${pathname === '/dashboard/portfolio' ? 'active' : ''}`}>
                       <Image src={pathname === '/dashboard/portfolio' ? dashboardIconActive_6 : dashboardIcon_6} alt="" />
                       <span>Portfolio</span>
                    </Link></li>
                  )}
                  
                  {/* AI Copilot - Gated access (requires completed consultation) */}
                  <li className="plr">
                    {aiCopilotAccess ? (
                      <Link href="/dashboard/ai-copilot" className={`d-flex w-100 align-items-center ${pathname === '/dashboard/ai-copilot' ? 'active' : ''}`}>
                         <Image src={pathname === '/dashboard/ai-copilot' ? dashboardIconActive_7 : dashboardIcon_7} alt="" />
                         <span>AI Copilot 🤖</span>
                      </Link>
                    ) : (
                      <div className={`d-flex w-100 align-items-center opacity-50 cursor-not-allowed`} title="Requires consultation approval">
                         <Image src={dashboardIcon_7} alt="" />
                         <span>AI Copilot 🤖</span>
                         <i className="fa-solid fa-lock ms-auto text-warning"></i>
                      </div>
                    )}
                  </li>
                  
                  {/* Documents & Account */}
                  <li className="bottom-line pt-30 lg-pt-20 mb-40 lg-mb-30"></li>
                  <li><div className="nav-title">Account</div></li>
                  <li className="plr"><Link href="/dashboard/documents" className={`d-flex w-100 align-items-center ${pathname === '/dashboard/documents' ? 'active' : ''}`}>
                     <Image src={pathname === '/dashboard/documents' ? dashboardIconActive_8 : dashboardIcon_8} alt="" />
                     <span>Documents</span>
                  </Link></li>
                  <li className="plr"><Link href="/dashboard/settings" className={`d-flex w-100 align-items-center ${pathname === '/dashboard/settings' ? 'active' : ''}`}>
                     <Image src={pathname === '/dashboard/settings' ? dashboardIconActive_9 : dashboardIcon_9} alt="" />
                     <span>Account Settings</span>
                  </Link></li>
               </ul>
            </nav>
            <div className="profile-complete-status bottom-line pb-35 plr">
               <div className="progress-value fw-500">82%</div>
               <div className="progress-line position-relative">
                  <div className="inner-line" style={{ width: "80%" }}></div>
               </div>
               <p>Profile Complete</p>
            </div>

            <div className="plr">
               <Link href="#" className="d-flex w-100 align-items-center logout-btn">
                  <div className="icon tran3s d-flex align-items-center justify-content-center rounded-circle"><Image src={dashboardIcon_11} alt="" /></div>
                  <span>Logout</span>
               </Link>
            </div>
         </div>
      </aside>
   )
}

export default DashboardHeaderOne;