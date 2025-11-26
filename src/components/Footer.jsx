export default function Footer() {
return (
<footer className="bg-black text-gray-300 py-10 mt-16">
<div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 px-6 text-sm">
<div>
<img src="/logo-white.png" className="h-12 mb-3" />
<p>Arambh Services – Your business growth partner.</p>
</div>
<div>
<h4 className="font-bold mb-2">Company</h4>
<ul className="space-y-1">
<li>About Us</li>
<li>Services</li>
<li>Contact</li>
</ul>
</div>
<div>
<h4 className="font-bold mb-2">Support</h4>
<ul className="space-y-1">
<li>FAQ</li>
<li>Help Desk</li>
<li>Terms & Conditions</li>
</ul>
</div>
<div>
<h4 className="font-bold mb-2">Contact</h4>
<p>Email: info@arambh.com</p>
<p>Phone: +91 98765 43210</p>
</div>
</div>
</footer>
);
}