export const seedHostels = [
  {
    id: 'mpc-boys-hostel',
    name: 'MPC Boys Hostel',
    owner: 'Arindam Mukherjee',
    phone: '9830127456',
    email: 'mpchostel.demo@example.com',
    address: 'Kalarait, Chak Kolarkhal, West Bengal 700107',
    latitude: 22.518195,
    longitude: 88.421211,
    photos: [
      {
        label: 'Hostel',
        src: '/hostels/mpc/WhatsApp Image 2026-09-25 at 10.18.53 AM.jpeg'
      }
    ],
    prices: {
      single: { withFood: '9500', withoutFood: '7200' },
      double: { withFood: '7800', withoutFood: '5800' },
      triple: { withFood: '6800', withoutFood: '4800' },
    },
    guest: { price: '500', withFood: true },
    foodOnly: '280',
    rules: 'No smoking or alcohol. Visitors allowed until 8 PM. Students must maintain hostel cleanliness.',
    verified: false,
  },

  {
    id: 'heritage-hostel-kalikapur',
    name: 'Heritage Hostel Kalikapur',
    owner: 'Sourav Chatterjee',
    phone: '9874016328',
    email: 'heritagehostel.demo@example.com',
    address: '108/17, N Purbachal Garden Rd, North Purbachal, Haltu, Kolkata, West Bengal 700078',
    latitude: 22.507887,
    longitude: 88.395845,
    photos: [
      {
        label: 'Hostel',
        src: '/hostels/heritage/WhatsApp Image 2026-09-26 at 9.18.32 AM.jpeg'
      }
    ],
    prices: {
      single: { withFood: '10000', withoutFood: '7500' },
      double: { withFood: '8000', withoutFood: '6000' },
      triple: { withFood: '7000', withoutFood: '5000' },
    },
    guest: { price: '450', withFood: true },
    foodOnly: '300',
    rules: 'Quiet hours after 10:30 PM. Outside guests must register at the entrance. ID proof required at check-in.',
    verified: true,
  },

  {
    id: 'rana-pg-kalikapur',
    name: 'Rana PG Kalikapur',
    owner: 'Rajesh Rana',
    phone: '9123456780',
    email: 'ranapg.demo@example.com',
    address: 'No 32, S Purbachal Hospital Rd, near Udayan Sangha Club, Eastend Park, Kalikapur, Haltu, Kolkata, West Bengal 700078',
    latitude: 22.501259,
    longitude: 88.392579,
    photos: [
      {
        label: 'Hostel',
        src: '/hostels/rana/WhatsApp Image 2026-09-27 at 2.04.08 PM (1).jpeg'
      }
    ],
    prices: {
      single: { withFood: '10500', withoutFood: '8000' },
      double: { withFood: '8200', withoutFood: '6200' },
      triple: { withFood: '7200', withoutFood: '5200' },
    },
    guest: { price: '550', withFood: true },
    foodOnly: '320',
    rules: 'Electricity included within reasonable usage. No loud music after 10 PM. Monthly rent must be paid by the 5th.',
    verified: false,
  },

  {
    id: 'anugraha-boys-hostel',
    name: 'Anugraha Boys Hostel',
    owner: 'Amitabh Sen',
    phone: '9804567123',
    email: 'anugrahaboys.demo@example.com',
    address: 'Ruby, 214, Rajdanga Main Road, near Gst Bhawan, Sector F, Kasba, Kolkata, West Bengal 700107',
    latitude: 22.511745,
    longitude: 88.396177,
    photos: [
      {
        label: 'Hostel',
        src: '/hostels/anugraha/WhatsApp Image 2026-09-27 at 2.09.47 PM (2).jpeg'
      }
    ],
    prices: {
      single: { withFood: '9000', withoutFood: '6800' },
      double: { withFood: '7400', withoutFood: '5400' },
      triple: { withFood: '6300', withoutFood: '4500' },
    },
    guest: { price: '400', withFood: true },
    foodOnly: '250',
    rules: 'Students must carry valid ID. No smoking inside rooms. Visitors permitted between 9 AM and 8 PM.',
    verified: true,
  },

  {
    id: 'rk-boys-hostel',
    name: 'RK Boys Hostel',
    owner: 'Rakesh Kumar',
    phone: '9051674382',
    email: 'rkboys.demo@example.com',
    address: '529 madurdaha,hussainpur,kolkata-700107',
    latitude: 22.5052260, 
    longitude: 88.4042810,
    photos: [
      {
        label: 'Hostel',
        src: '/hostels/rk/WhatsApp Image 2026-09-25 at 10.19.35 AM.jpeg'
      }
    ],
    prices: {
      single: { withFood: '8800', withoutFood: '6500' },
      double: { withFood: '7200', withoutFood: '5200' },
      triple: { withFood: '6200', withoutFood: '4400' },
    },
    guest: { price: '450', withFood: false },
    foodOnly: '260',
    rules: 'Monthly rent payable in advance. No overnight visitors. Common areas must be kept clean.',
    verified: false,
  },
  {
    id: 'urban-boys-hostel',
    name: 'Urban Boys Hostel',
    owner: 'Debashish Roy',
    phone: '9812345678',
    email: 'urbanboys.demo@example.com',
    address: 'GC68+X6V, Anandapur Rd, Nazirabad, Kolkata, Karimpur, West Bengal 700107',
    latitude: 22.521530,
    longitude: 88.415523,
    photos: [
      {
        label: 'Hostel',
        src: '/hostels/urban/WhatsApp Image 2026-09-28 at 5.20.20 PM.jpeg'
      }
    ],
    prices: {
      single: { withFood: '9800', withoutFood: '7200' },
      double: { withFood: '7900', withoutFood: '5700' },
      triple: { withFood: '6900', withoutFood: '4800' },
    },
    guest: { price: '500', withFood: true },
    foodOnly: '280',
    rules: 'Visitors are allowed until 8 PM. No smoking or alcohol inside the premises. Students must maintain cleanliness in rooms and common areas.',
    verified: false,
  },
];