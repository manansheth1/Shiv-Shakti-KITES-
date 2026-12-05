// All shop details are here. Change them once and the whole website updates.
export const shop = {
  name: 'Shiv Shakti Kites',
  city: 'Surendranagar',
  address: 'Opposite Sai Temple, Near Dudhrej Fatak, Street No. 1, Surendranagar, Gujarat, India',
  phones: ['9499644608', '9998361016'],
  whatsapp: '919499644608', // 91 + 10 digit number
  email: 'shivshaktikites@gmail.com',
  hours: 'Shop open every day, 9 am to 10 pm',
  onlineOrders: 'Send online orders 24x7',
  mapUrl: 'https://share.google/7AMOMwI0eT9f3Yvmk',
};

export function whatsappLink(message: string) {
  return `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(message)}`;
}
