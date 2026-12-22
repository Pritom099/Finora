import Banner from "../Banner/Banner";
import Features from "../Banner/Features";
import GoalSection from "../Banner/GoalSection";
import WhyChooseUs from "../Banner/WhyChooseUs";


const Home = () => {
    return (
        <div className="min-h-screen ">
            <Banner></Banner>
            <GoalSection></GoalSection>
            <Features></Features>
            <WhyChooseUs></WhyChooseUs>
        </div>
    );
};

export default Home;