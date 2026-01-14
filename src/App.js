

// src/App.js

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import ProductList from './ProductList';
import Footer from './Footer';
import Navbar from './Navbar';
import Cleansers from './Cleansers';
import Moisturizers from './Moisturizers';
import Serums from './Serums';
import Bodycare from './Bodycare';
import Eyes from './Eyes';
import Face from './Face';
import Lips from './Lips';
import Story from './OurStory';
import Contact from './ContactUs';
import Team from './TheTeam';
import Fragrance from './Fragrance';
import Login from './LogIn';
import SignUp from './SignUp';
import Employee from './Employee';
import EcoFaceCleanser from './EcoFaceCleanser';
import GentleFoamCleanser from './GentleFoamCleanser';
import DeepCleanGel from './DeepCleanGel';
import HydratingCleanser from './HydratingCleanser';
import PurifyingCleanser from './PurifyingCleanser';
import HydraBoostCream from './HydraBoostCream';
import DailyGlowMoisturizer from './DailyGlowMoisturizer';
import UltraRepairCream from './UltraRepairCream';
import RadiantSkinLotion from './RadiantSkinLotion';
import LightweightGelMoisturizer from './LightweightGelMoisturizer';
import VitaminCSerum from './VitaminCSerum';
import HyaluronicAcidSerum from './HyaluronicAcidSerum';
import RetinolRenewalSerum from './RetinolRenewalSerum';
import AntiAgingSerum from './AntiAgingSerum';
import BrighteningSerum from './BrighteningSerum';
import NourishingBodyLotion from './NourishingBodyLotion';
import ExfoliatingBodyScrub from './ExfoliatingBodyScrub';
import MoisturizingBodyButter from './MoisturizingBodyButter';
import RefreshingBodyWash from './RefreshingBodyWash';
import SoothingBodyOil from './SoothingBodyOil';
import Foundation from './Foundation';
import Blush from './Blush';
import Primer from './Primer';
import Concealer from './Concealer';
import Highlighter from './Highlighter';
import Mascara from './Mascara';
import Eyeliner from './Eyeliner';
import EyeshadowPalette from './EyeshadowPalette';
import BrowPencil from './BrowPencil';
import LashCurler from './LashCurler';
import Lipstick from './Lipstick';
import LipGloss from './LipGloss';
import LipBalm from './LipBalm';
import LipLiner from './LipLiner';
import LipScrub from './LipScrub';
import OceanBreeze from './OceanBreeze';
import LavenderDreams from './LavenderDreams';
import AmberSunset from './AmberSunset';
import CitrusZest from './CitrusZest';
import FloralEssence from './FloralEssence';
import Cart from './Cart';
import Checkout from './Checkout';
import ExclusiveOffers from './ExclusiveOffers';
import EmployeePortal from './EmployeePortal';
import { ProductProvider } from './ProductContext';
import { useCart } from './CartContext';


function App() {
    const [cartItems, setCartItems] = useState([]);
    // const [showPopup, setShowPopup] = useState(false); // State to manage popup visibility
    const { notification } = useCart(); // Access the notification from CartContext

    // const addToCart = (product) => {
    //     const itemExists = cartItems.find((item) => item.id === product.id);
    //     if (itemExists) {
    //         setCartItems(
    //             cartItems.map((item) =>
    //                 item.id === product.id
    //                     ? { ...item, quantity: item.quantity + 1 }
    //                     : item
    //             )
    //         );
    //     } else {
    //         setCartItems([...cartItems, { ...product, quantity: 1 }]);
    //     }

    //     // Show the popup
    //     setShowPopup(true);

    //     // Automatically hide the popup after 3 seconds
    //     setTimeout(() => setShowPopup(false), 3000);
    // };

    // const removeFromCart = (id) => {
    //     setCartItems(cartItems.filter((item) => item.id !== id));
    // };

    function HeroSection() {
        const navigate = useNavigate();

        return (
            <section className="hero">
                <h2>Clean, Conscious, and Cruelty Free.</h2>
                <button
                    className="hero-button"
                    onClick={() => navigate('/story')}
                >
                    Click to know more
                </button>
            </section>
        );
    }
    return (
        <ProductProvider>
        <Router>
            <div className="App">
                <Navbar />
                {/* Popup Notification */}
                {notification && (
                    <div className="popup">
                        <p>{notification}</p>
                    </div>
                )}
                <main>
                    <Routes>
                        <Route
                            path="/"
                            element={
                                <>
                                    <HeroSection />
                                    <ProductList />
                                </>
                            }
                        />
                                <Route path="/cleansers" element={<Cleansers />} />
                        <Route path="/moisturizers" element={<Moisturizers />} />
                        <Route path="/serums" element={<Serums />} />
                        <Route path="/bodycare" element={<Bodycare />} />
                        <Route path="/lips" element={<Lips />} />
                        <Route path="/face" element={<Face />} />
                        <Route path="/eyes" element={<Eyes />} />
                        <Route path="/story" element={<Story />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/team" element={<Team />} />
                        <Route path="/fragrance" element={<Fragrance />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<SignUp />} />
                        <Route path="/employee" element={<Employee />} />
                        <Route path="/product/1" element={<EcoFaceCleanser />} />
                        <Route path="/product/2" element={<GentleFoamCleanser />} />
                        <Route path="/product/3" element={<DeepCleanGel />} />
<Route path="/product/4" element={<HydratingCleanser />} />
<Route path="/product/5" element={<PurifyingCleanser />} />
<Route path="/product/6" element={<HydraBoostCream />} />
<Route path="/product/7" element={<DailyGlowMoisturizer />} />
<Route path="/product/8" element={<UltraRepairCream />} />
<Route path="/product/9" element={<RadiantSkinLotion />} />
<Route path="/product/10" element={<LightweightGelMoisturizer />}/>
<Route path="/product/11" element={<VitaminCSerum />} />
<Route path="/product/12" element={<HyaluronicAcidSerum />} />
<Route path="/product/13" element={<RetinolRenewalSerum />} />
<Route path="/product/14" element={<AntiAgingSerum />} />
<Route path="/product/15" element={<BrighteningSerum />} />
<Route path="/product/16" element={<NourishingBodyLotion />} />
<Route path="/product/17" element={<ExfoliatingBodyScrub />} />
<Route path="/product/18" element={<MoisturizingBodyButter />} />
<Route path="/product/19" element={<RefreshingBodyWash />} />
<Route path="/product/20" element={<SoothingBodyOil />} />
<Route path="/product/21" element={<Foundation />} />
                        <Route path="/product/22" element={<Blush />} />
                        <Route path="/product/23" element={<Primer />} />
                        <Route path="/product/24" element={<Concealer />} />
                        <Route path="/product/25" element={<Highlighter />} />
                        <Route path="/product/26" element={<Mascara />} />
                        <Route path="/product/27" element={<Eyeliner />} />
                        <Route path="/product/28" element={<EyeshadowPalette />} />
                        <Route path="/product/29" element={<BrowPencil />} />
                        <Route path="/product/30" element={<LashCurler />} />
                        <Route path="/product/31" element={<Lipstick />} />
<Route path="/product/32" element={<LipGloss />} />
<Route path="/product/33" element={<LipBalm />} />
<Route path="/product/34" element={<LipLiner />} />
<Route path="/product/35" element={<LipScrub />} />
<Route path="/product/36" element={<OceanBreeze />} />
<Route path="/product/37" element={<LavenderDreams />} />
<Route path="/product/38" element={<AmberSunset />} />
<Route path="/product/39" element={<CitrusZest />} />
<Route path="/product/40" element={<FloralEssence />} />
<Route path="/cart" element={<Cart />} />
<Route path="/checkout" element={<Checkout />} />
<Route path="/exclusive-offers" element={<ExclusiveOffers />} />
<Route path="/employee-portal" element={<EmployeePortal />} />
                        </Routes>
                    </main>
                    <Footer />
                </div>
            </Router>
        </ProductProvider>
    );
}

export default App;
