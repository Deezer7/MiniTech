import SpecialOffers from "./special-offers-card";

function OffersList(){
    return(
        <div>
            <h2>Our gaming PCs</h2>
            <SpecialOffers type="pc"  />
            <h2>Our special bundles</h2>
            <SpecialOffers type="bundle"/>
        
        </div>
    )
}

export default OffersList