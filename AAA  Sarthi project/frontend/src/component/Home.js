import Prenavbar from "./Prenavbar";
import Postnavbar from "./Postnavbar"
import Campaign from "./Campaign";
import Card from "./Card";
import tyre from '../component/assets/tyre_puncture.png'
import Card1 from "./Card1";
import juice from '../component/assets/Aaa-juice.jpg'
import juice1 from '../component/assets/Aaa-Sarthi-mix-berry-prime-juice.jpg'
import juice2 from '../component/assets/Aaa-Sarthi-Power-Prime-juice.jpg'
import Card02 from "./Card02";
import Footer from "./Footer";
function Home()
{
    return (
        <div>
            <Prenavbar />
            <Postnavbar/>
            <Campaign/>
            <Card supheading='About Product'
                    img= {tyre}
                    heading="Vehicle 360 PLUS Tyre Sealant."
                    subhaeding='Anti Puncture Gel'
                    para='The Puncture Solution is a preventative tyre sealant liquid. Puncture Solution tyre sealant creates a permanent repair, and keeps working for the life of the tyre.At Puncture Solution tyre sealant, we have extensive tyre background in all sectors of industry. Puncture Solution is a preventative tyre sealant liquid. Puncture Solution Tyre Sealant is capable of permanently sealing punctures of up to 6mm in diameter without the need to get it vulcanized. It is also environmental friendly as it is made from natural materials that are odorless, non-toxic, non-corrosive, and non-hazardous.' />
            <Card1 supheading1='Juice'
               heading1="Sea Buckthron Juice."
               subhaeding1="Ingredients:"
               img1={juice}
               para1= "Its Key Ingredient natural sea buckthorn Which Contains sea buckthorn extract, and natural flavors preseartive class!!Sea buckthorn is an herb. The leaves, flowers, and fruits are used to food supplements for good health. Sea buckthorn Juice are used for help in arthritis, gastrointestinal ulcers, gout, and skin rashes caused by infectious diseases such as measles. A tea containing sea buckthorn leaves is used as a source of vitamins, antioxidants, protein building blocks (amino acids), fatty acids and minerals; for improving blood pressure and lowering cholesterol;preventing and controlling blood vessel diseases; and boosting immunity. Sea buckthorn berries are used for preventing infections, improving sight, and slowing the aging process. Consume Contents within 30 days of opening the bottle. Direction for Use: Adults: 15-30 ml. twice daily. Children: 5-10 ml. twice daily or as directed by your Healthcare Professional Due to natural ingredients the colour taste and consistency may vary Some sediments are a naturaloccurrence."/>
            <Card supheading='Energy Juice'
                    img= {juice1}
                    heading="Energy Juice Mix Berry Prime."
                    subhaeding="Each 30 ml. contents"
                    para="INGREDIENTS: Sea Buckthorn, Crow berry, Bear berry, Bill berry, Bay berry, Dew berry, Mulberry, Goose berry, Black berry, Crane berry, Blue Berry, Acai berry, Grape seed, Strawberry, Green Apple, Orange, Banana, Jujube, Pineapple, Grapes Xanthan Gum (Thickener 415), Citric Acid (Acidity Regulator), Potassium Sorbate (to help protect flavor preservative 202), Sodium Benzoate (to help protect flavor 211).Benefits
                        • Protects Cells • Scavenges for Free Radicals Strengthens cell membrane Build Proteins. Restore Antioxidant Number Strengthers Immune System Enhances Cellular Communication Strengthens Nervous System • Helps reduce risk of Cancer Helps Digestion Relieves inflammation Fights Bacteria Fights Viruses Provices Essential Oils Combats effects of Diabetes Strengthens Vision Helps Prostate • Strengthens the Heart • Fights Cellular Mutation." />
            <Card1 supheading1='Juice'
               heading1="power prime juice."
               subhaeding1="Ingredients:"
               img1={juice2}
               para1= "Its Key Ingredient natural sea buckthorn Which Contains sea buckthorn extract, and natural flavors preseartive class!!Sea buckthorn is an herb. The leaves, flowers, and fruits are used to food supplements for good health. Sea buckthorn Juice are used for help in arthritis, gastrointestinal ulcers, gout, and skin rashes caused by infectious diseases such as measles. A tea containing sea buckthorn leaves is used as a source of vitamins, antioxidants, protein building blocks (amino acids), fatty acids and minerals; for improving blood pressure and lowering cholesterol;preventing and controlling blood vessel diseases; and boosting immunity. Sea buckthorn berries are used for preventing infections, improving sight, and slowing the aging process. Consume Contents within 30 days of opening the bottle. Direction for Use: Adults: 15-30 ml. twice daily. Children: 5-10 ml. twice daily or as directed by your Healthcare Professional Due to natural ingredients the colour taste and consistency may vary Some sediments are a naturaloccurrence."/>
            <Card02/>
        <Footer/>
        </div>
    )
}

export default Home;