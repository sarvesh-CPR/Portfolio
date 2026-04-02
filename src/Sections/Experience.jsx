import ProfileSidebar from "../Components/ProfileSidebar"
import { workExperiences } from "../constants"


const Experience = () => {
  return (
    <section className="c-space my-20">
        <div className="w-full text-white-600"></div>
        <h3  className="head-text"> My Work Experiance</h3>

        <div className="work-container">
            <div className="work-canvas">

                <ProfileSidebar />

            </div>

            <div className="work-content">
                <div className="sm:py-10 py-5 sm:px-5 px-2.5">
                    {workExperiences.map(({id,name , icon, pos , duration , title, animation} )=>(
                        <div key={id} className="work-content_container group">
                            <div className="flex flex-col h-full justify-start items-center py-2">
                                <div className="work-content_logo">
                                    <img src={icon} className="w-full h-full rounded-full object-cover " alt="logo" />
                                </div>
                                <div className="work-content_bar"/>
                            </div>
                            <div className="sm:p-5 px-2.5 py-5">
                                <p className="font-bold text-white-800">{name}</p>
                                <p className="text-sm mb-5 text-white-600">{pos} --{duration}</p>
                                <p className="text-white-500 group-hover:text-white transition ease-in-out duration-500">{title}</p>

                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>

    </section>
  )
}

export default Experience