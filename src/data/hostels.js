// Hard-coded hostels shown on the home page next to hostels published via the form.
// Put photos in /public/hostels/<hostel-slug>/ and reference them as "/hostels/<hostel-slug>/1.jpg".
//
// Template (copy, paste, fill in; leave a price as '' if that option isn't offered):
//
// {
//   id: 'green-valley',
//   name: 'Green Valley Hostel',
//   owner: 'Owner Name',
//   phone: '9876543210',
//   email: 'owner@example.com',
//   address: 'Full address',
//   photos: [{ label: 'Hostel', src: '/hostels/green-valley/1.jpg' }],
//   prices: {
//     single: { withFood: '9000', withoutFood: '7000' },
//     double: { withFood: '7500', withoutFood: '5500' },
//     triple: { withFood: '6500', withoutFood: '4500' },
//   },
//   guest: { price: '', withFood: true },   // optional, per day
//   foodOnly: '',                           // optional, per day
//   rules: '',
//   verified: false,                        // optional
// },
export const seedHostels = []
