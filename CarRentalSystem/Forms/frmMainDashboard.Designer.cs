
namespace CarRentalSystem.Forms
{
    partial class frmMainDashboard
    {
        /// <summary>
        /// Required designer variable.
        /// </summary>
        private System.ComponentModel.IContainer components = null;

        /// <summary>
        /// Clean up any resources being used.
        /// </summary>
        /// <param name="disposing">true if managed resources should be disposed; otherwise, false.</param>
        protected override void Dispose(bool disposing)
        {
            if (disposing && (components != null))
            {
                components.Dispose();
            }
            base.Dispose(disposing);
        }

        #region Windows Form Designer generated code

        /// <summary>
        /// Required method for Designer support - do not modify
        /// the contents of this method with the code editor.
        /// </summary>
        private void InitializeComponent()
        {
            panelSidebar = new Panel();
            btnlogout = new Button();
            btnsetting = new Button();
            btnReports = new Button();
            btnCustomers = new Button();
            btnCars = new Button();
            btnRentals = new Button();
            btnDashboard = new Button();
            panelNavbar = new Panel();
            label1 = new Label();
            btnclosewindow = new Button();
            panelMain = new Panel();
            panelSidebar.SuspendLayout();
            panelNavbar.SuspendLayout();
            SuspendLayout();
            // 
            // panelSidebar
            // 
            panelSidebar.BackColor = Color.FromArgb(44, 62, 80);
            panelSidebar.Controls.Add(btnlogout);
            panelSidebar.Controls.Add(btnsetting);
            panelSidebar.Controls.Add(btnReports);
            panelSidebar.Controls.Add(btnCustomers);
            panelSidebar.Controls.Add(btnCars);
            panelSidebar.Controls.Add(btnRentals);
            panelSidebar.Controls.Add(btnDashboard);
            panelSidebar.Dock = DockStyle.Left;
            panelSidebar.Location = new Point(0, 45);
            panelSidebar.Name = "panelSidebar";
            panelSidebar.Size = new Size(250, 690);
            panelSidebar.TabIndex = 0;
            // 
            // btnlogout
            // 
            btnlogout.BackColor = Color.FromArgb(44, 62, 80);
            btnlogout.FlatAppearance.BorderSize = 0;
            btnlogout.FlatStyle = FlatStyle.Flat;
            btnlogout.Font = new Font("Kantumruy", 10.2F, FontStyle.Regular, GraphicsUnit.Point, 0);
            btnlogout.ForeColor = Color.Red;
            btnlogout.Location = new Point(24, 404);
            btnlogout.Name = "btnlogout";
            btnlogout.Size = new Size(203, 46);
            btnlogout.TabIndex = 6;
            btnlogout.Text = "ចាកចេញ";
            btnlogout.UseVisualStyleBackColor = false;
            btnlogout.Click += btnlogout_Click;
            // 
            // btnsetting
            // 
            btnsetting.BackColor = Color.FromArgb(44, 62, 80);
            btnsetting.FlatAppearance.BorderSize = 0;
            btnsetting.FlatStyle = FlatStyle.Flat;
            btnsetting.Font = new Font("Kantumruy", 10.2F, FontStyle.Regular, GraphicsUnit.Point, 0);
            btnsetting.ForeColor = Color.Transparent;
            btnsetting.Location = new Point(24, 296);
            btnsetting.Name = "btnsetting";
            btnsetting.Size = new Size(203, 46);
            btnsetting.TabIndex = 5;
            btnsetting.Text = "ការកំណត់";
            btnsetting.UseVisualStyleBackColor = false;
            btnsetting.Click += btnsetting_Click;
            // 
            // btnReports
            // 
            btnReports.BackColor = Color.FromArgb(44, 62, 80);
            btnReports.FlatAppearance.BorderSize = 0;
            btnReports.FlatStyle = FlatStyle.Flat;
            btnReports.Font = new Font("Kantumruy", 10.2F, FontStyle.Regular, GraphicsUnit.Point, 0);
            btnReports.ForeColor = Color.Transparent;
            btnReports.Location = new Point(24, 244);
            btnReports.Name = "btnReports";
            btnReports.Size = new Size(203, 46);
            btnReports.TabIndex = 4;
            btnReports.Text = "របាយការណ៍";
            btnReports.UseVisualStyleBackColor = false;
            btnReports.Click += btnReports_Click;
            // 
            // btnCustomers
            // 
            btnCustomers.BackColor = Color.FromArgb(44, 62, 80);
            btnCustomers.FlatAppearance.BorderSize = 0;
            btnCustomers.FlatStyle = FlatStyle.Flat;
            btnCustomers.Font = new Font("Kantumruy", 10.2F, FontStyle.Regular, GraphicsUnit.Point, 0);
            btnCustomers.ForeColor = Color.Transparent;
            btnCustomers.Location = new Point(24, 192);
            btnCustomers.Name = "btnCustomers";
            btnCustomers.Size = new Size(203, 46);
            btnCustomers.TabIndex = 3;
            btnCustomers.Text = "គ្រប់គ្រងអតិថិជន";
            btnCustomers.UseVisualStyleBackColor = false;
            btnCustomers.Click += btnCustomers_Click;
            // 
            // btnCars
            // 
            btnCars.BackColor = Color.FromArgb(44, 62, 80);
            btnCars.FlatAppearance.BorderSize = 0;
            btnCars.FlatStyle = FlatStyle.Flat;
            btnCars.Font = new Font("Kantumruy", 10.2F, FontStyle.Regular, GraphicsUnit.Point, 0);
            btnCars.ForeColor = Color.Transparent;
            btnCars.Location = new Point(24, 140);
            btnCars.Name = "btnCars";
            btnCars.Size = new Size(203, 46);
            btnCars.TabIndex = 2;
            btnCars.Text = "គ្រប់គ្រងយានយន្ត";
            btnCars.UseVisualStyleBackColor = false;
            btnCars.Click += btnCars_Click;
            // 
            // btnRentals
            // 
            btnRentals.BackColor = Color.FromArgb(44, 62, 80);
            btnRentals.FlatAppearance.BorderSize = 0;
            btnRentals.FlatStyle = FlatStyle.Flat;
            btnRentals.Font = new Font("Kantumruy", 10.2F, FontStyle.Regular, GraphicsUnit.Point, 0);
            btnRentals.ForeColor = Color.Transparent;
            btnRentals.Location = new Point(24, 88);
            btnRentals.Name = "btnRentals";
            btnRentals.Size = new Size(203, 46);
            btnRentals.TabIndex = 1;
            btnRentals.Text = "ការជួលឡាន";
            btnRentals.UseVisualStyleBackColor = false;
            btnRentals.Click += btnRentals_Click;
            // 
            // btnDashboard
            // 
            btnDashboard.BackColor = Color.FromArgb(44, 62, 80);
            btnDashboard.FlatAppearance.BorderSize = 0;
            btnDashboard.FlatStyle = FlatStyle.Flat;
            btnDashboard.Font = new Font("Kantumruy", 10.2F, FontStyle.Regular, GraphicsUnit.Point, 0);
            btnDashboard.ForeColor = Color.Transparent;
            btnDashboard.Location = new Point(24, 36);
            btnDashboard.Name = "btnDashboard";
            btnDashboard.Size = new Size(203, 46);
            btnDashboard.TabIndex = 0;
            btnDashboard.Text = "ផ្ទាំងគ្រប់គ្រង";
            btnDashboard.UseVisualStyleBackColor = false;
            btnDashboard.Click += button1_Click;
            // 
            // panelNavbar
            // 
            panelNavbar.BackColor = Color.FromArgb(44, 62, 80);
            panelNavbar.Controls.Add(label1);
            panelNavbar.Controls.Add(btnclosewindow);
            panelNavbar.Dock = DockStyle.Top;
            panelNavbar.ForeColor = Color.Transparent;
            panelNavbar.Location = new Point(0, 0);
            panelNavbar.Name = "panelNavbar";
            panelNavbar.Size = new Size(1300, 45);
            panelNavbar.TabIndex = 1;
            // 
            // label1
            // 
            label1.AutoSize = true;
            label1.Location = new Point(82, 15);
            label1.Name = "label1";
            label1.Size = new Size(72, 20);
            label1.TabIndex = 0;
            label1.Text = "SwiftRent";
            // 
            // btnclosewindow
            // 
            btnclosewindow.BackColor = Color.FromArgb(44, 62, 80);
            btnclosewindow.FlatAppearance.BorderSize = 0;
            btnclosewindow.FlatStyle = FlatStyle.Flat;
            btnclosewindow.Font = new Font("Segoe UI Symbol", 18F, FontStyle.Bold, GraphicsUnit.Point, 0);
            btnclosewindow.ForeColor = Color.Transparent;
            btnclosewindow.Location = new Point(1267, 3);
            btnclosewindow.Name = "btnclosewindow";
            btnclosewindow.Size = new Size(30, 30);
            btnclosewindow.TabIndex = 5;
            btnclosewindow.Text = "*";
            btnclosewindow.UseVisualStyleBackColor = false;
            btnclosewindow.Click += btnclosewindow_Click;
            // 
            // panelMain
            // 
            panelMain.Dock = DockStyle.Fill;
            panelMain.Location = new Point(250, 45);
            panelMain.Name = "panelMain";
            panelMain.Size = new Size(1050, 690);
            panelMain.TabIndex = 2;
            panelMain.Paint += panel3_Paint;
            // 
            // frmMainDashboard
            // 
            AutoScaleDimensions = new SizeF(8F, 20F);
            AutoScaleMode = AutoScaleMode.Font;
            ClientSize = new Size(1300, 735);
            Controls.Add(panelMain);
            Controls.Add(panelSidebar);
            Controls.Add(panelNavbar);
            FormBorderStyle = FormBorderStyle.None;
            Name = "frmMainDashboard";
            Text = "frmMainDashboard";
            panelSidebar.ResumeLayout(false);
            panelNavbar.ResumeLayout(false);
            panelNavbar.PerformLayout();
            ResumeLayout(false);
        }

        private void panel3_Paint(object sender, PaintEventArgs e)
        {
            //throw new NotImplementedException();
        }

        #endregion

        private Panel panelSidebar;
        private Panel panelNavbar;
        private Panel panelMain;
        private Button btnDashboard;
        private Button btnclosewindow;
        private Label label1;
        private Button btnlogout;
        private Button btnsetting;
        private Button btnReports;
        private Button btnCustomers;
        private Button btnCars;
        private Button btnRentals;
    }
}