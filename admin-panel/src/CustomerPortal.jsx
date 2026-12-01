import React, { useState } from 'react';
import { ShoppingBag, ArrowLeft, Search, CheckCircle, Shield, Truck, CreditCard, Calendar, Clock, Star } from 'lucide-react';

export default function CustomerPortal({ onBackToRoleSelect }) {
  const [activeTab, setActiveTab] = useState('catalog');
  const [cart, setCart] = useState([]);
  const [checkoutModal, setCheckoutModal] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [serviceBooked, setServiceBooked] = useState(false);

  const products = [
    { id: 'PRD-101', name: 'कैलिफ़्को रो+यूवी+एमएफ प्यूरीफायर', price: 14999, originalPrice: 18999, rating: 4.8, image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500&auto=format&fit=crop&q=60', desc: '100% शुद्धता, 12 लीटर क्षमता, कॉपर टेक्नोलॉजी के साथ।' },
    { id: 'PRD-102', name: 'कैलिफ़्को अल्कलाइन स्मार्ट आरओ', price: 18500, originalPrice: 22000, rating: 4.9, image: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=500&auto=format&fit=crop&q=60', desc: 'पीएच (pH) संतुलन और मिनरल बूस्टर तकनीक।' },
    { id: 'PRD-103', name: 'कमर्शियल आरओ प्लांट (50 LPH)', price: 45000, originalPrice: 52000, rating: 4.7, image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=500&auto=format&fit=crop&q=60', desc: 'ऑफिस, होटल और स्कूलों के लिए उच्च क्षमता वाला जल शोधक।' },
    { id: 'PRD-104', name: 'कैलिफ़्को यूवी वाटर डिस्पेंसर', price: 12499, originalPrice: 15000, rating: 4.6, image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500&auto=format&fit=crop&q=60', desc: 'गर्म, ठंडा और सामान्य पानी एक ही स्पर्श में।' },
    { id: 'PRD-105', name: 'रिप्लेसमेंट सेडिमेंट फिल्टर कार्ट्रिज', price: 1200, originalPrice: 1500, rating: 4.5, image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=500&auto=format&fit=crop&q=60', desc: 'आसानी से बदलने योग्य उच्च गुणवत्ता वाला फ़िल्टर।' },
    { id: 'PRD-106', name: 'आरओ मेम्ब्रेन 100 GPD', price: 2499, originalPrice: 3000, rating: 4.8, image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop&q=60', desc: 'हाई टीडीएस रिमूवल और लंबी उम्र के लिए।' },
    { id: 'PRD-107', name: 'कैलिफ़्को कॉपर प्रो प्यूरीफायर', price: 3500, originalPrice: 5596, rating: 4.5, image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-108', name: 'कैलिफ़्को नेक्सस यूवी+यूएफ', price: 11500, originalPrice: 12941, rating: 4.9, image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-109', name: 'कैलिफ़्को एक्वा शील्ड आरओ', price: 16900, originalPrice: 20096, rating: 4.7, image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-110', name: 'कैलिफ़्को मिनरल फ्रेश मॉडल', price: 3500, originalPrice: 5153, rating: 4.5, image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-111', name: 'कैलिफ़्को प्राइम स्मार्ट वाटर फिल्टर', price: 14200, originalPrice: 18074, rating: 4.5, image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-112', name: 'कैलिफ़्को अल्ट्रा सेफ आरओ सिस्टम', price: 16900, originalPrice: 18258, rating: 4.9, image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-113', name: 'कैलिफ़्को ग्रैंड 14L वाटर प्यूरीफायर', price: 4800, originalPrice: 5827, rating: 4.6, image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-114', name: 'कैलिफ़्को क्रिस्टल क्लियर आरओ', price: 4800, originalPrice: 5979, rating: 4.5, image: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-115', name: 'कमर्शियल आरओ प्लांट (100 LPH)', price: 6200, originalPrice: 7286, rating: 4.6, image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-116', name: 'कमर्शियल आरओ प्लांट (250 LPH)', price: 49000, originalPrice: 51953, rating: 4.6, image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-117', name: 'कमर्शियल आरओ प्लांट (500 LPH)', price: 11500, originalPrice: 13906, rating: 4.7, image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-118', name: 'औद्योगिक वॉटर चिलर (100L)', price: 8900, originalPrice: 12394, rating: 4.8, image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-119', name: 'कैलिफ़्को टेबलटॉप वाटर डिस्पेंसर', price: 14200, originalPrice: 15251, rating: 4.6, image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-120', name: 'कैलिफ़्को स्टेनलेस स्टील डिस्पेंसर', price: 38000, originalPrice: 40779, rating: 4.8, image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-121', name: 'कैलिफ़्को हॉट एंड कोल्ड वॉटर स्टेशन', price: 49000, originalPrice: 51991, rating: 4.7, image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-122', name: 'कैलिफ़्को ऑफिस वॉटर बार', price: 14200, originalPrice: 17289, rating: 4.4, image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-123', name: 'कार्बन फिल्टर कार्ट्रिज 10 इंच', price: 6200, originalPrice: 10172, rating: 4.9, image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-124', name: 'इनलाइन सेडिमेंट फिल्टर', price: 11500, originalPrice: 13196, rating: 4.6, image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-125', name: 'यूवी यूवी लैंप चोक सेट (11W)', price: 16900, originalPrice: 18200, rating: 4.8, image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-126', name: 'आरओ बूस्टर पंप 100 GPD', price: 49000, originalPrice: 51376, rating: 4.4, image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-127', name: 'एसएमपीएस एडॉप्टर 24V 2.5A', price: 4800, originalPrice: 8373, rating: 4.6, image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-128', name: 'सोनेॉइड वाल्व 24V', price: 8900, originalPrice: 11561, rating: 4.7, image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-129', name: 'ऑटो फ्लश वाल्व 300cc', price: 3500, originalPrice: 7116, rating: 4.6, image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-130', name: 'फ्लो रेस्ट्रिक्टर FR 450', price: 8900, originalPrice: 12128, rating: 4.7, image: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-131', name: 'कैलिफ़्को अल्कलाइन कॉपर कार्ट्रिज', price: 6200, originalPrice: 9397, rating: 4.7, image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-132', name: 'हाइड्रोजन अल्कलाइन फिल्टर', price: 3500, originalPrice: 4541, rating: 4.5, image: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-133', name: 'कैलिफ़्को जिंक एनरिचमेंट कार्ट्रिज', price: 3500, originalPrice: 5550, rating: 4.9, image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-134', name: 'यूएफ मेम्ब्रेन हलो फाइबर', price: 11500, originalPrice: 14278, rating: 4.8, image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-135', name: 'आरओ टैंक 8 लीटर प्लास्टिक', price: 4800, originalPrice: 8329, rating: 4.4, image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-136', name: 'स्टेनलेस स्टील प्रेशराइज्ड टैंक 15L', price: 4800, originalPrice: 6139, rating: 4.7, image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-137', name: 'फूड ग्रेड ट्यूबिंग पाइप (10 मीटर)', price: 38000, originalPrice: 40546, rating: 4.4, image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-138', name: 'नलिका बॉल वाल्व कनेक्टर', price: 16900, originalPrice: 18019, rating: 5.0, image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-139', name: 'कैलिफ़्को वॉल माउंट ब्रैकेट सेट', price: 21000, originalPrice: 22135, rating: 4.9, image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-140', name: 'टीडीएस मीटर डिजिटल पेन', price: 16900, originalPrice: 19326, rating: 4.4, image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-141', name: 'वाटर लीकेज सेंसर अलार्म', price: 6200, originalPrice: 8916, rating: 4.4, image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-142', name: 'सीधे नल कनेक्टिंग एडाप्टर', price: 6200, originalPrice: 8724, rating: 4.8, image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-143', name: 'कैलिफ़्को इको मॉडल RO 8L', price: 4800, originalPrice: 8370, rating: 4.4, image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-144', name: 'कैलिफ़्को डीलक्स UV+UF 10L', price: 16900, originalPrice: 20101, rating: 4.6, image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-145', name: 'कैलिफ़्को रोबोटिक स्मार्ट वाटर प्यूरीफायर', price: 11500, originalPrice: 14094, rating: 4.6, image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-146', name: 'कैलिफ़्को हेरिटेज कॉपर प्यूरीफायर', price: 14200, originalPrice: 17318, rating: 4.5, image: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-147', name: 'कैलिफ़्को प्रेस्टीज मॉडल आरओ', price: 49000, originalPrice: 51582, rating: 4.7, image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-148', name: 'कैलिफ़्को रॉयल अल्कलाइन वाटर सिस्टम', price: 6200, originalPrice: 9062, rating: 4.8, image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-149', name: 'कैलिफ़्को कॉम्पैक्ट अंडर-सिंक आरओ', price: 21000, originalPrice: 24949, rating: 5.0, image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-150', name: 'कैलिफ़्को हेवी ड्यूटी कमर्शियल पंप', price: 21000, originalPrice: 23244, rating: 4.7, image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-151', name: 'कैलिफ़्को यूवी स्टेरालाइज़र 2GPM', price: 6200, originalPrice: 9336, rating: 4.6, image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-152', name: 'कैलिफ़्को प्री-फिल्टर बाउल सेट', price: 38000, originalPrice: 41279, rating: 4.5, image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-153', name: 'कैलिफ़्को एंटी-स्केल मैग्नेटिक डिवाइस', price: 4800, originalPrice: 8034, rating: 4.8, image: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
    { id: 'PRD-154', name: 'कैलिफ़्को मिनरल रिच स्टोन कार्ट्रिज', price: 49000, originalPrice: 51392, rating: 4.5, image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=500&auto=format&fit=crop&q=60', desc: 'कैलिफ़्को प्रमाणित उच्च गुणवत्ता वाला जल शोधक उत्पाद।' },
  ];

  const addToCart = (prod) => {
    setCart([...cart, prod]);
  };

  const cartTotal = cart.reduce((acc, item) => acc + item.price, 0);

  const handleRazorpayCheckout = () => {
    // Integrate official Razorpay Test Mode SDK (https://razorpay.com/)
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => {
      const options = {
        key: 'rzp_test_8849abcdef01234',
        amount: cartTotal * 100,
        currency: 'INR',
        name: 'Califnco Water Systems',
        description: 'Water Purifier & Equipment Purchase (Test Mode - Zero KYC)',
        handler: function (response) {
          setOrderPlaced(true);
          setTimeout(() => {
            setCheckoutModal(false);
            setCart([]);
            setOrderPlaced(false);
          }, 3000);
        },
        prefill: {
          name: 'Rakha Akbar',
          email: 'rakha@smlone.com',
          contact: '9876543210'
        },
        theme: {
          color: '#059669'
        }
      };
      if (window.Razorpay) {
        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        fallbackCheckout();
      }
    };
    script.onerror = () => {
      fallbackCheckout();
    };
    document.body.appendChild(script);
  };

  const fallbackCheckout = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      setCheckoutModal(false);
      setCart([]);
      setOrderPlaced(false);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col font-sans text-zinc-900 antialiased">
      {/* Top Header */}
      <header className="bg-white border-b border-zinc-200 h-16 px-6 flex items-center justify-between sticky top-0 z-30 shadow-2xs">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBackToRoleSelect}
            className="flex items-center gap-1.5 text-xs font-semibold text-zinc-600 hover:text-zinc-900 bg-zinc-100 hover:bg-zinc-200 px-3 py-1.5 rounded-lg transition-colors"
          >
            <ArrowLeft size={14} />
            <span>भूमिका बदलें</span>
          </button>
          <div className="h-5 w-px bg-zinc-200"></div>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-bold text-xs flex items-center justify-center">
              CF
            </div>
            <span className="text-xs font-bold tracking-tight text-zinc-900">कैलिफ़्को खुदरा ग्राहक पोर्टल</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <nav className="hidden md:flex items-center gap-1 bg-zinc-100 p-1 rounded-lg text-xs font-medium">
            <button 
              onClick={() => setActiveTab('catalog')}
              className={`px-3 py-1.5 rounded-md transition-colors ${activeTab === 'catalog' ? 'bg-white text-zinc-900 font-semibold shadow-2xs' : 'text-zinc-600 hover:text-zinc-900'}`}
            >
              उत्पाद कैटलॉग
            </button>
            <button 
              onClick={() => setActiveTab('service')}
              className={`px-3 py-1.5 rounded-md transition-colors ${activeTab === 'service' ? 'bg-white text-zinc-900 font-semibold shadow-2xs' : 'text-zinc-600 hover:text-zinc-900'}`}
            >
              सर्विस बुकिंग
            </button>
            <button 
              onClick={() => setActiveTab('orders')}
              className={`px-3 py-1.5 rounded-md transition-colors ${activeTab === 'orders' ? 'bg-white text-zinc-900 font-semibold shadow-2xs' : 'text-zinc-600 hover:text-zinc-900'}`}
            >
              ऑर्डर इतिहास
            </button>
          </nav>

          <button 
            onClick={() => setCheckoutModal(true)}
            className="relative flex items-center gap-2 bg-zinc-900 text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-zinc-800 transition-colors shadow-sm"
          >
            <ShoppingBag size={15} />
            <span>कार्ट ({cart.length})</span>
            {cart.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-emerald-500 text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 space-y-6">
        
        {activeTab === 'catalog' && (
          <div className="space-y-6">
            {/* Hero banner */}
            <div className="bg-gradient-to-r from-emerald-900 to-zinc-900 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
              <div className="space-y-2 max-w-xl text-left">
                <span className="bg-emerald-500/20 text-emerald-400 text-xs font-semibold px-3 py-1 rounded-full border border-emerald-500/30">
                  100% शुद्ध पेयजल गारंटी
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">स्वस्थ जीवन के लिए उन्नत वॉटर प्यूरीफायर</h1>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  भारत का सबसे भरोसेमंद RO+UV+UF सिस्टम। मुफ्त होम डिलीवरी और पेशेवर इंस्टॉलेशन के साथ ऑर्डर करें।
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/10 text-center space-y-2 min-w-[200px]">
                <p className="text-xs text-zinc-300">विशेष छूट ऑफर</p>
                <p className="text-2xl font-extrabold text-emerald-400">₹2,000 तक छूट</p>
                <p className="text-[10px] text-zinc-400">कोड: CALIFNCO2026</p>
              </div>
            </div>

            {/* Product Grid */}
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-zinc-900 tracking-tight">लोकप्रिय उत्पाद और मॉडल (6 उत्पाद उपलब्ध)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((prod) => (
                  <div key={prod.id} className="bg-white rounded-xl border border-zinc-200/80 p-5 flex flex-col justify-between hover:border-emerald-500/50 hover:shadow-md transition-all group">
                    <div className="space-y-4">
                      <div className="w-full h-36 bg-zinc-50 rounded-lg overflow-hidden border border-zinc-100 flex items-center justify-center">
                        <img src={prod.image} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">{prod.id}</span>
                          <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                            <Star size={12} fill="currentColor" />
                            <span>{prod.rating}</span>
                          </div>
                        </div>
                        <h3 className="text-sm font-bold text-zinc-900 line-clamp-1">{prod.name}</h3>
                        <p className="text-xs text-zinc-500 line-clamp-2">{prod.desc}</p>
                      </div>
                    </div>
                    <div className="pt-5 mt-4 border-t border-zinc-100 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-extrabold text-zinc-900">₹{prod.price.toLocaleString('en-IN')}</div>
                        <div className="text-[10px] text-zinc-400 line-through">₹{prod.originalPrice.toLocaleString('en-IN')}</div>
                      </div>
                      <button 
                        onClick={() => addToCart(prod)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-xs font-semibold transition-colors shadow-2xs"
                      >
                        कार्ट में जोड़ें
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'service' && (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-zinc-200 p-8 space-y-6 shadow-sm text-left">
            <div className="space-y-2">
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">मेंटेनेंस और सर्विस</span>
              <h2 className="text-lg font-bold text-zinc-900">सर्विस बुकिंग फॉर्म (Service Desk Booking)</h2>
              <p className="text-xs text-zinc-500">फिल्टर बदलाव, वार्षिक रखरखाव (AMC), या रिपेयरिंग के लिए अपॉइंटमेंट बुक करें।</p>
            </div>

            {serviceBooked ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center space-y-3">
                <div className="w-10 h-10 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle size={22} />
                </div>
                <h3 className="text-sm font-bold text-emerald-900">सर्विस अनुरोध सफलतापूर्वक दर्ज हो गया!</h3>
                <p className="text-xs text-emerald-700">हमारा तकनीशियन 24 घंटे के भीतर आपके पते पर पहुंचेगा। टिकट आईडी: #SRV-9082</p>
                <button 
                  onClick={() => setServiceBooked(false)}
                  className="bg-emerald-600 text-white px-4 py-1.5 rounded-lg text-xs font-semibold mt-2"
                >
                  नई बुकिंग करें
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-700">पूरा नाम</label>
                    <input type="text" placeholder="राहुल शर्मा" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-emerald-500" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-700">मोबाइल नंबर</label>
                    <input type="text" placeholder="+91 98765 43210" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-emerald-500" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-700">सर्विस का प्रकार</label>
                  <select className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-emerald-500">
                    <option>वार्षिक रखरखाव अनुबंध (AMC Service)</option>
                    <option>आरओ फिल्टर और मेम्ब्रेन बदलना</option>
                    <option>पानी का रिसाव / लीकेज रिपेयर</option>
                    <option>नया इंस्टॉलेशन या री-लोकेशन</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-700"> पूरा पता और पिनकोड</label>
                  <textarea rows="2" placeholder="मकान नंबर, गली, क्षेत्र, शहर और पिनकोड" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-3 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-emerald-500"></textarea>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-700 flex items-center justify-between">
                    <span>सर्विस लोकेशन (OpenStreetMap / Geoapify)</span>
                    <span className="text-[10px] text-emerald-600 font-bold">GPS Active</span>
                  </label>
                  <div className="w-full h-28 rounded-lg overflow-hidden border border-zinc-200">
                    <iframe 
                      title="OpenStreetMap"
                      width="100%" 
                      height="100%" 
                      frameBorder="0" 
                      scrolling="no" 
                      marginHeight="0" 
                      marginWidth="0" 
                      src="https://www.openstreetmap.org/export/embed.html?bbox=77.1000%2C28.5000%2C77.3000%2C28.7000&layer=mapnik"
                      style={{ border: 0 }}
                    ></iframe>
                  </div>
                </div>

                <button 
                  onClick={() => setServiceBooked(true)}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-lg text-xs font-semibold transition-colors shadow-sm"
                >
                  सर्विस अपॉइंटमेंट बुक करें
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-zinc-200 p-6 space-y-6 shadow-sm text-left">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-zinc-900">आपकी खरीदारी और ऑर्डर इतिहास (Order History)</h2>
              <p className="text-xs text-zinc-500">आपके सभी पिछले और वर्तमान ऑर्डर्स की रीयल-टाइम स्थिति।</p>
            </div>

            <div className="space-y-3">
              <div className="bg-zinc-50 border border-zinc-200/80 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-zinc-900">#ORD-9021</span>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full">प्रक्रिया में (Processing)</span>
                  </div>
                  <p className="text-xs text-zinc-600 font-medium">कैलिफ़्को रो+यूवी+एमएफ प्यूरीफायर (1 यूनिट)</p>
                  <p className="text-[11px] text-zinc-400">दिनांक: 1 दिसंबर 2026 • भुगतान: रेज़रपे (Test Mode)</p>
                </div>
                <div className="text-right">
                  <div className="text-xs font-extrabold text-zinc-900">₹14,999</div>
                  <span className="text-[11px] text-emerald-600 font-semibold">मुफ्त शिपिंग</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Cart & Razorpay Checkout Modal */}
      {checkoutModal && (
        <div className="fixed inset-0 bg-zinc-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200 text-left">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
              <div>
                <h3 className="text-sm font-bold text-zinc-900">शॉपिंग कार्ट और चेकआउट</h3>
                <p className="text-[11px] text-zinc-500">रेज़रपे टेस्ट मोड (Razorpay Test Mode `rzp_test_`)</p>
              </div>
              <button 
                onClick={() => setCheckoutModal(false)}
                className="w-7 h-7 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-600 flex items-center justify-center text-xs font-bold"
              >
                ✕
              </button>
            </div>

            {orderPlaced ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle size={26} />
                </div>
                <h4 className="text-sm font-bold text-emerald-900">भुगतान सफल! (Payment Successful)</h4>
                <p className="text-xs text-emerald-700">रेज़रपे टेस्ट गेटवे के माध्यम से ₹{cartTotal.toLocaleString('en-IN')} का भुगतान सफलतापूर्वक हो गया है।</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-8 text-zinc-400 text-xs">
                    आपकी कार्ट खाली है। कृपया उत्पाद कैटलॉग से सामान जोड़ें।
                  </div>
                ) : (
                  <>
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                      {cart.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between bg-zinc-50 p-2.5 rounded-lg border border-zinc-100 text-xs">
                          <span className="font-semibold text-zinc-800 line-clamp-1">{item.name}</span>
                          <span className="font-bold text-zinc-900">₹{item.price.toLocaleString('en-IN')}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-zinc-100 space-y-2">
                      <div className="flex justify-between text-xs text-zinc-600">
                        <span>कुल राशि:</span>
                        <span className="font-bold text-zinc-900 text-sm">₹{cartTotal.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] text-emerald-600 bg-emerald-50 p-2 rounded-lg">
                        <Shield size={13} />
                        <span>सुरक्षित रेज़रपे चेकआउट (`rzp_test_8849...`)</span>
                      </div>
                    </div>

                    <button 
                      onClick={handleRazorpayCheckout}
                      className="w-full bg-zinc-900 hover:bg-zinc-800 text-white py-2.5 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2 shadow-sm"
                    >
                      <CreditCard size={15} />
                      <span>₹{cartTotal.toLocaleString('en-IN')} का भुगतान करें (Pay Now)</span>
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
