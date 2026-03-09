using System;
using System.Windows.Forms;

namespace CarRentalSystem
{
    internal static class Program
    {
        [STAThread]
        static void Main()
        {
            ApplicationConfiguration.Initialize();
            Application.Run(new Forms.frmMainDashboard());
            

        }
    }
}