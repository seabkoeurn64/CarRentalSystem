using System;

namespace CarRentalSystem.Models
{
    // យើងប្រើ public ដើម្បីឱ្យ Namespace ផ្សេងទៀត (ដូចជា Services) អាចហៅប្រើបាន
    public class User
    {
        public int Id { get; set; }
        public string Email { get; set; }
        public string Password { get; set; }

        // អ្នកអាចបន្ថែម Property ផ្សេងទៀតនៅទីនេះបាន (ដូចជា FullName, Phone)
    }
}