export default function Footer() {
    return (
        <footer className="bg-slate-800 text-gray-300 py-10 px-6">
            <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6">
                <div>
                    <h3 className="font-bold text-white mb-2">Working Hours</h3>
                    <p>Mon – Sat: 9 AM – 7 PM</p>
                    <p>Sunday: Closed</p>
                </div>

                <div>
                    <h3 className="font-bold text-white mb-2">Company</h3>
                    <p>About</p>
                    <p>Services</p>
                    <p>Blog</p>
                </div>

                <div>
                    <h3 className="font-bold text-white mb-2">Contact</h3>
                    <p>+92 456 789 12</p>
                    <p>autoservice@gmail.com</p>
                </div>

                <div>
                    <h3 className="font-bold text-white mb-2">Service Areas</h3>
                    <p>Los Angeles</p>
                    <p>Huntington Beach</p>
                    <p>Anaheim</p>
                </div>
            </div>
        </footer>
    );
}
