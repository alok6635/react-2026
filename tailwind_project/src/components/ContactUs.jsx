import React from 'react';
import contactus from '../assets/Image/contactus.jpg';

const ContactUs = () => {
    return (
        <>
            <div className="relative h-[57vh] w-full md:h-[75vh] mt-[-20vh] md:mt-[-22vh]">
                <img
                    className="absolute top-0 left-0 w-full h-full object-contain sm:object-cover sm:object-top md:object-cover "
                    src={contactus}
                    alt="Contact Us"
                />
            </div>
            <div className="w-full h-full flex flex-col justify-center items-center text-white p-4 md:p-8">
                <h1 className="text-3xl md:text-4xl text-black font-bold">Our Branches</h1>
                <h2 className="text-xl md:text-2xl text-blue-500 font-bold mt-4">Contact Details</h2>
                <div className="flex flex-col md:flex-row justify-between mt-8 w-full px-4 md:px-8 text-black">
                    <div className="w-full md:w-1/2 mb-8 md:mb-0">
                        <h1 className="text-xl md:text-2xl font-bold">Delhi (NCR) INDIA</h1>
                        <div className="mt-4">
                            <h1 className="text-lg md:text-xl font-bold">ADDRESS:</h1>
                            <p>Dwarka Sector-8 Bagdola Village H.No. -125, 3rd Floor.</p>
                            <a
                                href="https://maps.app.goo.gl/pN4xuXdkShEmLE7DA"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-500 underline mt-2 inline-block"
                            >
                                View on Google Maps
                            </a>
                        </div>
                        <div className="mt-4">
                            <h1 className="text-lg md:text-xl font-bold">PHONE:</h1>
                            <p>+91-9719900723</p>
                            <p>+91-9205282804</p>
                        </div>
                        <div className="mt-4">
                            <h1 className="text-lg md:text-xl font-bold">EMAIL:</h1>
                            <p>successminer@777gmail.com</p>
                        </div>
                    </div>
                    <div className="w-full md:w-1/2">
                        {/* Google Map Embed */}
                        <div className="h-56 md:h-64 w-full mb-4">
                            <iframe
                                title="Google Map"
                                className="w-full h-full"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.695944389029!2d77.03300041502965!3d28.576500982440595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1e98282b9c41%3A0x787a4b27c2bb5e3a!2sDwarka%20Sector-8%2C%20Bagdola%20Village%2C%20New%20Delhi%2C%20Delhi%20110045%2C%20India!5e0!3m2!1sen!2sus!4v1692539451232!5m2!1sen!2sus"
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>

                        {/* Google Static Map Image */}
                        <div className="h-56 w-full">
                            <img
                                className="w-full h-full object-cover"
                                src={`https://maps.googleapis.com/maps/api/staticmap?center=Dwarka+Sector-8,+Bagdola+Village,+New+Delhi,+India&zoom=15&size=600x300&maptype=roadmap&markers=color:red%7Clabel:A%7C28.576500982440595,77.03300041502965&key=YOUR_API_KEY`}
                                alt="Google Map"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ContactUs;
