// [city, state / UT, ...alternate spellings people search for]
const RAW = [
  // Andhra Pradesh
  ['Visakhapatnam', 'Andhra Pradesh', 'Vizag'], ['Vijayawada', 'Andhra Pradesh'], ['Guntur', 'Andhra Pradesh'],
  ['Nellore', 'Andhra Pradesh'], ['Tirupati', 'Andhra Pradesh'], ['Kurnool', 'Andhra Pradesh'],
  ['Rajahmundry', 'Andhra Pradesh'], ['Kakinada', 'Andhra Pradesh'], ['Kadapa', 'Andhra Pradesh', 'Cuddapah'],
  ['Anantapur', 'Andhra Pradesh'], ['Amaravati', 'Andhra Pradesh'],
  // Arunachal Pradesh / Assam / Manipur / Meghalaya / Mizoram / Nagaland / Sikkim / Tripura
  ['Itanagar', 'Arunachal Pradesh'], ['Guwahati', 'Assam', 'Gauhati'], ['Silchar', 'Assam'],
  ['Dibrugarh', 'Assam'], ['Jorhat', 'Assam'], ['Imphal', 'Manipur'], ['Shillong', 'Meghalaya'],
  ['Aizawl', 'Mizoram'], ['Kohima', 'Nagaland'], ['Dimapur', 'Nagaland'], ['Gangtok', 'Sikkim'],
  ['Agartala', 'Tripura'],
  // Bihar
  ['Patna', 'Bihar'], ['Gaya', 'Bihar'], ['Bhagalpur', 'Bihar'], ['Muzaffarpur', 'Bihar'],
  ['Darbhanga', 'Bihar'], ['Purnia', 'Bihar'],
  // Chandigarh / Chhattisgarh / Delhi / Goa
  ['Chandigarh', 'Chandigarh'], ['Raipur', 'Chhattisgarh'], ['Bhilai', 'Chhattisgarh'],
  ['Bilaspur', 'Chhattisgarh'], ['Korba', 'Chhattisgarh'], ['Delhi', 'Delhi', 'New Delhi', 'NCR'],
  ['Panaji', 'Goa', 'Panjim'], ['Margao', 'Goa', 'Madgaon'], ['Vasco da Gama', 'Goa'],
  // Gujarat
  ['Ahmedabad', 'Gujarat'], ['Surat', 'Gujarat'], ['Vadodara', 'Gujarat', 'Baroda'], ['Rajkot', 'Gujarat'],
  ['Gandhinagar', 'Gujarat'], ['Bhavnagar', 'Gujarat'], ['Jamnagar', 'Gujarat'], ['Junagadh', 'Gujarat'],
  ['Anand', 'Gujarat'],
  // Haryana
  ['Gurugram', 'Haryana', 'Gurgaon'], ['Faridabad', 'Haryana'], ['Panipat', 'Haryana'], ['Ambala', 'Haryana'],
  ['Hisar', 'Haryana'], ['Rohtak', 'Haryana'], ['Karnal', 'Haryana'], ['Sonipat', 'Haryana'],
  // Himachal Pradesh / J&K / Ladakh
  ['Shimla', 'Himachal Pradesh'], ['Dharamshala', 'Himachal Pradesh'], ['Solan', 'Himachal Pradesh'],
  ['Srinagar', 'Jammu & Kashmir'], ['Jammu', 'Jammu & Kashmir'], ['Leh', 'Ladakh'],
  // Jharkhand
  ['Ranchi', 'Jharkhand'], ['Jamshedpur', 'Jharkhand'], ['Dhanbad', 'Jharkhand'], ['Bokaro', 'Jharkhand', 'Bokaro Steel City'],
  // Karnataka
  ['Bengaluru', 'Karnataka', 'Bangalore'], ['Mysuru', 'Karnataka', 'Mysore'], ['Mangaluru', 'Karnataka', 'Mangalore'],
  ['Hubballi', 'Karnataka', 'Hubli', 'Hubli-Dharwad'], ['Belagavi', 'Karnataka', 'Belgaum'],
  ['Kalaburagi', 'Karnataka', 'Gulbarga'], ['Davanagere', 'Karnataka'], ['Ballari', 'Karnataka', 'Bellary'],
  ['Udupi', 'Karnataka'], ['Shivamogga', 'Karnataka', 'Shimoga'],
  // Kerala
  ['Thiruvananthapuram', 'Kerala', 'Trivandrum'], ['Kochi', 'Kerala', 'Cochin', 'Ernakulam'],
  ['Kozhikode', 'Kerala', 'Calicut'], ['Thrissur', 'Kerala', 'Trichur'], ['Kollam', 'Kerala', 'Quilon'],
  ['Kannur', 'Kerala', 'Cannanore'],
  // Madhya Pradesh
  ['Indore', 'Madhya Pradesh'], ['Bhopal', 'Madhya Pradesh'], ['Jabalpur', 'Madhya Pradesh'],
  ['Gwalior', 'Madhya Pradesh'], ['Ujjain', 'Madhya Pradesh'], ['Sagar', 'Madhya Pradesh'], ['Rewa', 'Madhya Pradesh'],
  // Maharashtra
  ['Mumbai', 'Maharashtra', 'Bombay'], ['Pune', 'Maharashtra', 'Poona'], ['Nagpur', 'Maharashtra'],
  ['Thane', 'Maharashtra'], ['Navi Mumbai', 'Maharashtra'], ['Nashik', 'Maharashtra', 'Nasik'],
  ['Chhatrapati Sambhajinagar', 'Maharashtra', 'Aurangabad'], ['Solapur', 'Maharashtra'],
  ['Kolhapur', 'Maharashtra'], ['Amravati', 'Maharashtra'], ['Nanded', 'Maharashtra'], ['Sangli', 'Maharashtra'],
  ['Akola', 'Maharashtra'], ['Jalgaon', 'Maharashtra'], ['Latur', 'Maharashtra'], ['Ahmednagar', 'Maharashtra', 'Ahilyanagar'],
  ['Pimpri-Chinchwad', 'Maharashtra', 'PCMC'], ['Kalyan-Dombivli', 'Maharashtra', 'Kalyan', 'Dombivli'],
  ['Vasai-Virar', 'Maharashtra'], ['Chandrapur', 'Maharashtra'], ['Wardha', 'Maharashtra'],
  ['Yavatmal', 'Maharashtra'], ['Bhandara', 'Maharashtra'], ['Gondia', 'Maharashtra'],
  // Odisha / Puducherry
  ['Bhubaneswar', 'Odisha'], ['Cuttack', 'Odisha'], ['Rourkela', 'Odisha'], ['Berhampur', 'Odisha'],
  ['Sambalpur', 'Odisha'], ['Puri', 'Odisha'], ['Puducherry', 'Puducherry', 'Pondicherry'],
  // Punjab
  ['Ludhiana', 'Punjab'], ['Amritsar', 'Punjab'], ['Jalandhar', 'Punjab'], ['Patiala', 'Punjab'],
  ['Bathinda', 'Punjab'], ['Mohali', 'Punjab', 'SAS Nagar'],
  // Rajasthan
  ['Jaipur', 'Rajasthan'], ['Jodhpur', 'Rajasthan'], ['Kota', 'Rajasthan'], ['Udaipur', 'Rajasthan'],
  ['Ajmer', 'Rajasthan'], ['Bikaner', 'Rajasthan'], ['Alwar', 'Rajasthan'], ['Bhilwara', 'Rajasthan'],
  ['Sikar', 'Rajasthan'], ['Bharatpur', 'Rajasthan'],
  // Tamil Nadu
  ['Chennai', 'Tamil Nadu', 'Madras'], ['Coimbatore', 'Tamil Nadu', 'Kovai'], ['Madurai', 'Tamil Nadu'],
  ['Tiruchirappalli', 'Tamil Nadu', 'Trichy'], ['Salem', 'Tamil Nadu'], ['Tirunelveli', 'Tamil Nadu'],
  ['Erode', 'Tamil Nadu'], ['Vellore', 'Tamil Nadu'], ['Thoothukudi', 'Tamil Nadu', 'Tuticorin'],
  ['Tiruppur', 'Tamil Nadu'], ['Thanjavur', 'Tamil Nadu', 'Tanjore'], ['Hosur', 'Tamil Nadu'],
  // Telangana
  ['Hyderabad', 'Telangana'], ['Secunderabad', 'Telangana'], ['Warangal', 'Telangana'],
  ['Nizamabad', 'Telangana'], ['Karimnagar', 'Telangana'], ['Khammam', 'Telangana'],
  // Uttar Pradesh
  ['Lucknow', 'Uttar Pradesh'], ['Kanpur', 'Uttar Pradesh', 'Cawnpore'], ['Varanasi', 'Uttar Pradesh', 'Banaras', 'Benares'],
  ['Agra', 'Uttar Pradesh'], ['Prayagraj', 'Uttar Pradesh', 'Allahabad'], ['Meerut', 'Uttar Pradesh'],
  ['Ghaziabad', 'Uttar Pradesh'], ['Noida', 'Uttar Pradesh'], ['Greater Noida', 'Uttar Pradesh'],
  ['Bareilly', 'Uttar Pradesh'], ['Aligarh', 'Uttar Pradesh'], ['Moradabad', 'Uttar Pradesh'],
  ['Gorakhpur', 'Uttar Pradesh'], ['Saharanpur', 'Uttar Pradesh'], ['Jhansi', 'Uttar Pradesh'],
  ['Mathura', 'Uttar Pradesh'], ['Firozabad', 'Uttar Pradesh'], ['Ayodhya', 'Uttar Pradesh', 'Faizabad'],
  ['Muzaffarnagar', 'Uttar Pradesh'],
  // Uttarakhand
  ['Dehradun', 'Uttarakhand'], ['Haridwar', 'Uttarakhand'], ['Roorkee', 'Uttarakhand'],
  ['Haldwani', 'Uttarakhand'], ['Rishikesh', 'Uttarakhand'],
  // West Bengal
  ['Kolkata', 'West Bengal', 'Calcutta'], ['Howrah', 'West Bengal'], ['Durgapur', 'West Bengal'],
  ['Asansol', 'West Bengal'], ['Siliguri', 'West Bengal'], ['Kharagpur', 'West Bengal'],
]

export const INDIAN_CITIES = RAW
  .map(([name, state, ...aliases]) => ({ name, state, aliases }))
  .sort((a, b) => a.name.localeCompare(b.name))

const POPULAR_NAMES = ['Delhi', 'Mumbai', 'Bengaluru', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad', 'Nagpur', 'Lucknow', 'Jaipur', 'Indore']
export const POPULAR_CITIES = POPULAR_NAMES.map((n) => INDIAN_CITIES.find((c) => c.name === n))
