import React from 'react';
import xImg from '../../assets/x.png';
import linkedinImg from '../../assets/linkedin.png';
import fbImg from '../../assets/facebook.png';
import mailImg from '../../assets/mail.png';

const Footer = () => {
    return (
        <div>
            <footer className="footer sm:footer-horizontal p-10 bg-black text-white">
                <div className='flex flex-col md:flex-row justify-around gap-10 md:gap-18 md:p-20'>
                    <div className='w-[350px]'>
                        <h1 className='text-2xl font-semibold md:mb-4'>
                            CS — Ticket System
                        </h1>
                        <p className=' text-[#A1A1AA]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                    </div>
                    <div className='flex flex-col gap-2 w-[160px]'>
                        <h6 className="text-white font-bold md:mb-4">COMPANY</h6>
                        <a className="link link-hover text-[#A1A1AA]">About us</a>
                        <a className="link link-hover text-[#A1A1AA]">Our Mission</a>
                        <a className="link link-hover text-[#A1A1AA]">Contact Saled</a>
                    </div>
                    <div className='flex flex-col gap-2 w-[130px]'>
                        <h6 className="text-white font-bold md:mb-4">SERVICES</h6>
                        <a className="link link-hover text-[#A1A1AA]">Products & Services</a>
                        <a className="link link-hover text-[#A1A1AA]">Customer Stories</a>
                        <a className="link link-hover text-[#A1A1AA]">Download Apps</a>
                    </div>
                    <div className='flex flex-col gap-2 w-[160px]'>
                        <h6 className="text-white font-bold md:mb-4">INFORMATION</h6>
                        <a className="link link-hover text-[#A1A1AA]">Privacy Policy</a>
                        <a className="link link-hover text-[#A1A1AA]">Terms & Conditions</a>
                        <a className="link link-hover text-[#A1A1AA]">Join Us</a>
                    </div>
                    <div className='flex flex-col gap-2 w-[220px]'>
                        <h6 className="text-white font-bold md:mb-4">SOCIAL LINKS</h6>
                        <div className='flex items-center gap-1'>
                            <img src={xImg} alt="" />
                            <a className="link link-hover text-[#A1A1AA]">@CS — Ticket System</a>
                        </div>
                        <div className='flex items-center gap-1'>
                            <img src={linkedinImg} alt="" />
                            <a className="link link-hover text-[#A1A1AA]">@CS — Ticket System</a>
                        </div>
                        <div className='flex items-center gap-1'>
                            <img src={fbImg} alt="" />
                            <a className="link link-hover text-[#A1A1AA]">@CS — Ticket System</a>
                        </div>
                        <div className='flex items-center gap-1'>
                            <img src={mailImg} alt="" />
                            <a className="link link-hover text-[#A1A1AA]">support@cst.com</a>
                        </div>
                    </div>
                </div>
            </footer>
            <footer className="footer sm:footer-horizontal footer-center p-4 bg-black text-white border-t-1 border-t-gray-600">
                <aside className='py-3'>
                    <p>© 2025 CS — Ticket System. All rights reserved.</p>
                </aside>
            </footer>
        </div>

    );
};

export default Footer;