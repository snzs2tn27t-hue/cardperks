
export const categories = [
    'All', 'Dining & Food', 'Fashion & Accessories', 'Travel & Leisure',
    'E-commerce & Technology', 'Groceries & Essentials', 'Entertainment & OTT',
    'Home & Living', 'Health & Wellness', 'Miscellaneous', 'Jewellery',
    'New', 'Books & Stationery', 'Beauty & Personal Care', 'Sports & Fitness',
    'Shopping', 'Gaming'
];

export const popularVouchers = [
    {
        id: 1,
        name: 'Taj Epicure Plus',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnAtu-QR6_CP0UCf8hGSh8dHj4yewlwefB85eeU3BS67QiT7BNghVu9jovQ5g2OuIII8B0wauqVKWqqCrofZcXz0omkiYX35URgsMko3joKfPbkQsF_sRvdJxwC_Pnn_BRHGBiyN5K0gGvsWk1fvDf6cyKuYfTOg44NoaPrw00xleFvYnwpgoWJLM09qfojjO1qaFokVb9vgJfD7C5MzT830-eVg4Ak1RW0Ae7pG9ix5luRmVLwxhBJEaehh0XhzGMADwLxoMZDmzL',
        discount: '25% OFF',
        description: 'Luxury Dining & Stays',
        badge: 'Ends in 4h',
        badgeType: 'timer'
    },
    {
        id: 2,
        name: 'Ethos Watches',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFfCT9brPI76WstLeXdvhwzyQzMLCmk_VJo_BgYOUfSuz6yDuPO3Q-NpYfSWOCHy2UpDqsrvtHw8738PhRs4Ro0dG5a1DXkP893rGvFLYHPtGPEnecAoY-vUUnJ-8vPcKRHnWos6qtatC0zPIllktk9dCLUSv-8SWvqCJ0wmUzRraxbmwunVBDN-KJ0MfegzEsFnFgadnh0puXm2jibqALd_pOA_41ZainYE6z1xaN5cqiSBpwyh_yRjMBesbNp_NDedAvXiWlHk9k',
        discount: '5% Back',
        description: 'Plus free comprehensive insurance.',
        badge: 'Cashback',
        badgeType: 'cashback'
    },
    {
        id: 3,
        name: 'Singapore Air',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBx03ltNqZoOIZlJQYFqxtEjXqM_Jvl2Sxh2m7-XZoaCpaWnH3Y4-4FT-IScynKfw9ksaBpcVNWoDKW0ASAJbdAHJo2SzmSmO3NQQKR3iqnDHG9aG3fCl6AJ1gn6QiEQR4Y8X_NF-Xyv3_TORTYc8ys7ARPGCNUwy09SxhNmlpKyxyOujhiBcweVI590fLu36KfGS7vCD-UvgPnotDjf4QeBArbf51KpNn5f_cGRvnBEs2GAZetuyGqYAw6ipdJS5jrHyF0m0fcvPaV',
        discount: '2x Pts',
        description: 'Double points on Business Class bookings.',
        badge: 'Multiplier',
        badgeType: 'multiplier'
    }
];

export const allVouchers = [
    { id: 1, name: 'Amazon Pay', category: 'Shopping & Utilities', rate: '3.0%', value: '₹5k - ₹50k', logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6ooTpHUSnAD9hmeg7s1PEfgLoq7kgBpeRRPU3a3UGNEWHnVXEA_L6LkoilChCHJwo4H14Mk62SWPWZVKKi_pFE1dyrTT77oFgpp4bOtByYracviXGTEh65FgAUKScYl3rY3QI9gzY1vbSfsWghAyIcNJ4MhbN_Bdp7S7VK_e4cbFbzKKus6pwVFAIbWJPHz4M5GQOGUoTXsUXOvPKZVohrvtzk6ijpTy6Srrf_i6qx_xl253JXbk3WyVqWZn0PaTesO0ZpzCTJpfi', description: 'Utility Bill Payments & Shopping', accent: '#000000' },
    { id: 2, name: 'Flipkart', category: 'Electronics & Fashion', rate: '4.5%', value: '₹2k - ₹25k', logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSMojF3rvw73gprVwzCBUCoYRgI7GOdnc5eaplizQrIJFpqkUc82WRJCdZquN9bFgBtvpP4YlW1Lm194FZ0zp-U3RXf6JrB9pOap1dkSJXo6R3my73kgrwLyzDQpCV4kIYR2ZpIGcbtp21fSPMrxinvCds4i4Vai7MVmm2VYwzCrkvohNi29HXy1KvU4Va4i3tzSK2H0YHgtp0KCNnYMu4WNfuCLpGpRDjdNodgD1O90-NtzIftNXGAk74yLUJLeLMgymQetDZiqAY', description: 'Big Billion Days Offers', accent: '#2874f0' },
    { id: 3, name: 'Tata CLiQ Lux', category: 'Premium Brands', rate: '8.0%', value: '₹10k - ₹1L', logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEdbAgcCQMfi9KSzqnzCkFTwBfgbiHmvO4JYxSLr-QOKwrsZ8RuVC1zMGzO7Qpn7r7Jqd1WxR41uPbdKQuH9Qf4Tw5F1k1-9F-QSCK2Y3fmFgvZBG5F3fnjXYThBhD6wMvrlzs15z2Ti6ndRui3p3Q0bD-sQX8pV_4A-1G0MDkXdgWA2SONVMyMY_M2oydYeutePq7VEVqMACY2-dPZGNrPEpwnaLc3t_6hA17oH3yD8M3fqlM4gzSXtiw26o513btn_K0OcKP9f12', description: 'Luxury Fashion & Lifestyles', accent: '#000000' },
    { id: 4, name: 'MakeMyTrip', category: 'Flights & Hotels', rate: '6.5%', value: '₹5k - ₹50k', logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCM-ONx7YRVj3FdDI7tiF6jXggWo8vVeNsdhmAYpSva-x39r2gRDg2MuwUK1ln_XSPJldShfEX1j95iBTv4RPvUA-0-ZrzUT4DPxVlrmKOTFKFJNAA-DxsIa4oSwTNiS5VANIKVCyzPYhhEZLCqfrT9Nvda9LQcB2Wjcm6BDfhdeG13QGkpyA0OO1IZqjs29PqRSFgyNz12sw5HzSz_s5W45A_HQj3bKMYUl5h13-Lq0D0ve-4Y06wOlIdJxYAruOA5D9mqEOQ2QLyc', description: 'Hotels, Flights & Holiday Packages', accent: '#c11b1b' },
    { id: 5, name: 'Croma', category: 'Electronics', rate: '2.5%', value: '₹1k - ₹20k', logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqEG-P67B28mebCrP1nukI8G_eCwTqUK7Lx0oZknEOlpKdz4VRBIdFrJlfukKbWnLdPxI9VOAjfQygXpMM75e4uHL3zOCQMQLw05jzckvAlTUeS6d9MGNV07y5CoSaIxE_pJXWBwunxq7Ms4IsV2vcF5s9eNMRrt8EKnGZMkHUpM-yLMawMt2GhJXIL_GqWMuM0ryNo1Hp0FsiczJ3FcAj7KPCSRY5an8AoW9iTbYeZwBfcp_KhhpkcRB9t2qnqhpaqOxuaGBZShwE', description: 'Gadgets & Home Appliances', accent: '#00e9a3' },
    { id: 6, name: 'Zomato Gold', category: 'Dining', rate: '9.0%', value: '₹500 - ₹2k', logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCBDsnC14q0_RtAr00y67eEuLu8dLGD68k501H14IrHKN_BNxt9vv8diQPGeelzcAwSEPSGkq0vZ9pebC204ch2vPFsNlJGdMAaLQPu4XotNdynDU1rvyEA3PkNy0iJDndHsrbXxXuJn5sPT09ltohF_BuHPccFAbpaCWDGT7QnNGTm-dx4dbfwO2c2zguNuv6Ckylis_NbykYPBreFM-F4GHg05m2uYwHQxHxm9pb05NsSOg5GMd0FoSuCorZktrSJkJI6jkmTBjBw', description: 'Food Delivery & Dining', accent: '#cb202d' },
    { id: 7, name: 'Uber', category: 'Travel & Commute', rate: '4.0%', value: '₹250 - ₹1k', logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCjrU0BovYB7KFoJhxYaf2i-WqsZTevE70yUIKVEMbNBZhTsoPXjT7aqYFOAUil2l5t8O8MFYglpR_hW5eHBWDhGsUmgsy_hF9Q5s-C8cmQ11T7T9Q9gPvwV27ntdl0cMGJkBgIeeh6ZC7qim8E-RMPNbBqISe1ePwrqn-bP6NdFyLwtnvJ0VvJu8GiDE8VfTijj24fd4Y2upd6CJdCz-77xzTdIF9Myw8Ou_2JRZ9FL3m0LZbvi5O_TT4cDD5UuET-ALKanV6kjJxe', description: 'Rides & Intercity Travel', accent: '#000000' },
    { id: 8, name: 'Pantaloons', category: 'Fashion Retail', rate: '7.5%', value: '₹1k - ₹10k', logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrkvktUP3yXOPrJLGn0AA6smpfIUsoQK99C-5YueLjRuPK00TgFDvZNaZmi1Li5CSzosnNv1NDHYfyAgXSVoFKNy9ee0mh5MHcrTFVjvCorI8FiU7dwyvjEL2STBXZti9nAMJmNI_tpTiVWHNY0vKhKeuvawd6vKzeDv_gUb4PbNNVTKwu5XunDVSuD7y_WF1g8IwHLcP79RA33q6HBZTeYnLc3W7va1wMxuycU3N6Ths8WvSqZNVU30TfCdBQA4yXnI1mqjQUZi8l', description: 'Trendy Fashion & Styles', accent: '#000000' },
];
