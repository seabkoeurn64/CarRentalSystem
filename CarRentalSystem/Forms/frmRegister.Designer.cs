namespace CarRentalSystem.Forms
{
    partial class frmRegister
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
            label4 = new Label();
            btnback = new Button();
            txtpw = new TextBox();
            txtemail = new TextBox();
            label3 = new Label();
            label2 = new Label();
            label1 = new Label();
            txtFullname = new TextBox();
            txtcomfrompw = new TextBox();
            label5 = new Label();
            label6 = new Label();
            btnlogin = new Button();
            btnCreate = new Button();
            SuspendLayout();
            // 
            // label4
            // 
            label4.AutoSize = true;
            label4.Font = new Font("Kantumruy", 10.8F, FontStyle.Bold, GraphicsUnit.Point, 0);
            label4.ForeColor = Color.FromArgb(51, 51, 51);
            label4.Location = new Point(140, 91);
            label4.Name = "label4";
            label4.Size = new Size(289, 33);
            label4.TabIndex = 17;
            label4.Text = "សូមបង្កើតគណនីរបស់អ្នកដើម្បីបន្ត";
            // 
            // btnback
            // 
            btnback.FlatAppearance.BorderSize = 0;
            btnback.FlatStyle = FlatStyle.Flat;
            btnback.Font = new Font("Kantumruy", 10.8F, FontStyle.Regular, GraphicsUnit.Point, 0);
            btnback.Location = new Point(21, 21);
            btnback.Name = "btnback";
            btnback.Size = new Size(165, 47);
            btnback.TabIndex = 16;
            btnback.Text = "< ត្រឡប់ក្រោយ";
            btnback.UseVisualStyleBackColor = true;
            btnback.Click += btnback_Click;
            // 
            // txtpw
            // 
            txtpw.Location = new Point(124, 373);
            txtpw.Name = "txtpw";
            txtpw.Size = new Size(305, 27);
            txtpw.TabIndex = 15;
            // 
            // txtemail
            // 
            txtemail.Location = new Point(124, 280);
            txtemail.Name = "txtemail";
            txtemail.Size = new Size(305, 27);
            txtemail.TabIndex = 14;
            // 
            // label3
            // 
            label3.AutoSize = true;
            label3.Font = new Font("Kantumruy", 10.8F, FontStyle.Bold, GraphicsUnit.Point, 0);
            label3.ForeColor = Color.FromArgb(51, 51, 51);
            label3.Location = new Point(124, 333);
            label3.Name = "label3";
            label3.Size = new Size(112, 33);
            label3.TabIndex = 11;
            label3.Text = "ពាក្យសម្ងាត់";
            // 
            // label2
            // 
            label2.AutoSize = true;
            label2.Font = new Font("Kantumruy", 10.8F, FontStyle.Bold, GraphicsUnit.Point, 0);
            label2.ForeColor = Color.FromArgb(51, 51, 51);
            label2.Location = new Point(124, 233);
            label2.Name = "label2";
            label2.Size = new Size(70, 33);
            label2.TabIndex = 10;
            label2.Text = "អ៊ីម៉ែល";
            // 
            // label1
            // 
            label1.AutoSize = true;
            label1.Font = new Font("Kantumruy", 16.2F, FontStyle.Bold, GraphicsUnit.Point, 0);
            label1.Location = new Point(182, 23);
            label1.Name = "label1";
            label1.Size = new Size(180, 50);
            label1.TabIndex = 9;
            label1.Text = "បង្កើតគណនី";
            // 
            // txtFullname
            // 
            txtFullname.Location = new Point(124, 203);
            txtFullname.Name = "txtFullname";
            txtFullname.Size = new Size(305, 27);
            txtFullname.TabIndex = 19;
            // 
            // txtcomfrompw
            // 
            txtcomfrompw.Location = new Point(124, 457);
            txtcomfrompw.Name = "txtcomfrompw";
            txtcomfrompw.Size = new Size(305, 27);
            txtcomfrompw.TabIndex = 21;
            // 
            // label5
            // 
            label5.AutoSize = true;
            label5.Font = new Font("Kantumruy", 10.8F, FontStyle.Bold, GraphicsUnit.Point, 0);
            label5.ForeColor = Color.FromArgb(51, 51, 51);
            label5.Location = new Point(124, 417);
            label5.Name = "label5";
            label5.Size = new Size(167, 33);
            label5.TabIndex = 20;
            label5.Text = "បញ្ជាក់ពាក្យសម្ងាត់";
            // 
            // label6
            // 
            label6.AutoSize = true;
            label6.Font = new Font("Kantumruy", 10.8F, FontStyle.Bold, GraphicsUnit.Point, 0);
            label6.ForeColor = Color.FromArgb(51, 51, 51);
            label6.Location = new Point(124, 158);
            label6.Name = "label6";
            label6.Size = new Size(102, 33);
            label6.TabIndex = 22;
            label6.Text = "ឈ្មោះពេញ";
            // 
            // btnlogin
            // 
            btnlogin.FlatAppearance.BorderSize = 0;
            btnlogin.FlatStyle = FlatStyle.Flat;
            btnlogin.Font = new Font("Kantumruy", 10.8F, FontStyle.Bold, GraphicsUnit.Point, 0);
            btnlogin.Location = new Point(297, 502);
            btnlogin.Name = "btnlogin";
            btnlogin.Size = new Size(191, 47);
            btnlogin.TabIndex = 33;
            btnlogin.Text = "មានគណនីរួចហើយ?";
            btnlogin.UseVisualStyleBackColor = true;
            // 
            // btnCreate
            // 
            btnCreate.FlatAppearance.BorderSize = 0;
            btnCreate.FlatStyle = FlatStyle.Flat;
            btnCreate.Font = new Font("Kantumruy", 12F, FontStyle.Regular, GraphicsUnit.Point, 0);
            btnCreate.Location = new Point(126, 502);
            btnCreate.Name = "btnCreate";
            btnCreate.Size = new Size(165, 47);
            btnCreate.TabIndex = 32;
            btnCreate.Text = "បង្កើតគណនី";
            btnCreate.UseVisualStyleBackColor = true;
            // 
            // frmRegister
            // 
            AutoScaleDimensions = new SizeF(8F, 20F);
            AutoScaleMode = AutoScaleMode.Font;
            ClientSize = new Size(550, 585);
            Controls.Add(btnlogin);
            Controls.Add(btnCreate);
            Controls.Add(label6);
            Controls.Add(txtcomfrompw);
            Controls.Add(label5);
            Controls.Add(txtFullname);
            Controls.Add(label4);
            Controls.Add(btnback);
            Controls.Add(txtpw);
            Controls.Add(txtemail);
            Controls.Add(label3);
            Controls.Add(label2);
            Controls.Add(label1);
            Name = "frmRegister";
            Text = "frmRegister";
            Load += frmRegister_Load;
            ResumeLayout(false);
            PerformLayout();
        }

        #endregion

        private Label label4;
        private Button btnback;
        private TextBox txtpw;
        private TextBox txtemail;
        private Label label3;
        private Label label2;
        private Label label1;
        private TextBox txtFullname;
        private TextBox txtcomfrompw;
        private Label label5;
        private Label label6;
        private Button btnlogin;
        private Button btnCreate;
    }
}