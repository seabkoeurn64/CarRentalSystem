namespace CarRentalSystem.Forms
{
    partial class frmForgotPassword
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
            button3 = new Button();
            textBox1 = new TextBox();
            button1 = new Button();
            label3 = new Label();
            label2 = new Label();
            label1 = new Label();
            SuspendLayout();
            // 
            // label4
            // 
            label4.AutoSize = true;
            label4.Font = new Font("Kantumruy", 10.8F, FontStyle.Bold, GraphicsUnit.Point, 0);
            label4.ForeColor = Color.FromArgb(51, 51, 51);
            label4.Location = new Point(148, 167);
            label4.Name = "label4";
            label4.Size = new Size(108, 33);
            label4.TabIndex = 24;
            label4.Text = "សូមបញ្ចូល ";
            // 
            // button3
            // 
            button3.FlatAppearance.BorderSize = 0;
            button3.FlatStyle = FlatStyle.Flat;
            button3.Font = new Font("Kantumruy", 10.8F, FontStyle.Regular, GraphicsUnit.Point, 0);
            button3.Location = new Point(28, 26);
            button3.Name = "button3";
            button3.Size = new Size(165, 47);
            button3.TabIndex = 23;
            button3.Text = "< ត្រឡប់ក្រោយ";
            button3.UseVisualStyleBackColor = true;
            // 
            // textBox1
            // 
            textBox1.Location = new Point(159, 273);
            textBox1.Name = "textBox1";
            textBox1.Size = new Size(305, 27);
            textBox1.TabIndex = 22;
            // 
            // button1
            // 
            button1.FlatAppearance.BorderSize = 0;
            button1.FlatStyle = FlatStyle.Flat;
            button1.Font = new Font("Kantumruy", 13.8F, FontStyle.Bold, GraphicsUnit.Point, 0);
            button1.Location = new Point(202, 347);
            button1.Name = "button1";
            button1.Size = new Size(165, 47);
            button1.TabIndex = 21;
            button1.Text = "ចូលគណនី";
            button1.UseVisualStyleBackColor = true;
            // 
            // label3
            // 
            label3.AutoSize = true;
            label3.Font = new Font("Kantumruy", 10.8F, FontStyle.Bold, GraphicsUnit.Point, 0);
            label3.ForeColor = Color.FromArgb(51, 51, 51);
            label3.Location = new Point(148, 325);
            label3.Name = "label3";
            label3.Size = new Size(0, 33);
            label3.TabIndex = 20;
            // 
            // label2
            // 
            label2.AutoSize = true;
            label2.Font = new Font("Kantumruy", 10.8F, FontStyle.Bold, GraphicsUnit.Point, 0);
            label2.ForeColor = Color.FromArgb(51, 51, 51);
            label2.Location = new Point(148, 225);
            label2.Name = "label2";
            label2.Size = new Size(70, 33);
            label2.TabIndex = 19;
            label2.Text = "អ៊ីម៉ែល";
            // 
            // label1
            // 
            label1.AutoSize = true;
            label1.Font = new Font("Kantumruy", 16.2F, FontStyle.Bold, GraphicsUnit.Point, 0);
            label1.Location = new Point(202, 78);
            label1.Name = "label1";
            label1.Size = new Size(225, 50);
            label1.TabIndex = 18;
            label1.Text = "ប្តូរពាក្យសម្ងាត់ថ្មី";
            // 
            // frmForgotPassword
            // 
            AutoScaleDimensions = new SizeF(8F, 20F);
            AutoScaleMode = AutoScaleMode.Font;
            ClientSize = new Size(618, 555);
            Controls.Add(label4);
            Controls.Add(button3);
            Controls.Add(textBox1);
            Controls.Add(button1);
            Controls.Add(label3);
            Controls.Add(label2);
            Controls.Add(label1);
            Name = "frmForgotPassword";
            Text = "frmForgotPassword";
            ResumeLayout(false);
            PerformLayout();
        }

        #endregion

        private Label label4;
        private Button button3;
        private TextBox textBox1;
        private Button button1;
        private Label label3;
        private Label label2;
        private Label label1;
    }
}