using System;

namespace CarRentalSystem.Models
{
    // ប្រើ public ដើម្បីឱ្យ Services អាចចូលប្រើបាន
    public class Customer
    {
        public int CustomerId { get; set; }
        public string FullName { get; set; }
        public string Phone { get; set; }
        public string LicenseNumber { get; set; }

        // អ្នកអាចបន្ថែម Property ផ្សេងទៀតប្រសិនបើត្រូវការ (ឧ. Address, Email)
    }
}