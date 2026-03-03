# DevSecOps Assignments

## Assignment 1: Linux Monitoring and Log Analysis

### Objective

Monitor system performance and analyze logs using Linux commands.

### Commands Used

* `top` / `htop` → CPU usage
* `free -h` → Memory usage
* `df -h` → Disk usage
* `ps aux` → Running processes
* `journalctl` → System logs

### Monitoring Script

**monitor.sh**

```bash
#!/bin/bash
echo "System Report - $(date)"
echo "CPU Usage:"
top -b -n1 | head -5
echo "Memory Usage:"
free -h
echo "Disk Usage:"
df -h
echo "Top Processes:"
ps aux --sort=-%cpu | head -5
echo "Recent Logs:"
journalctl -n 5
```

Run:

```bash
chmod +x monitor.sh
./monitor.sh
```

---

## Assignment 2: Automating Server Setup using Terraform (AWS EC2)

### Objective

Provision an AWS EC2 Linux instance using Terraform.

### Steps

1. Install Terraform
2. Create `main.tf` with EC2 and Security Group (SSH 22, HTTP 80)
3. Run:

```bash
terraform init
terraform plan
terraform apply
```

4. Connect using:

```bash
ssh -i key.pem ec2-user@<public-ip>
```

5. Destroy infrastructure:

```bash
terraform destroy
```

---

## Assignment 3: Chrome Extension for Speaker-Separated Transcription

### Objective

Build a Chrome Extension that:

* Captures meeting audio
* Separates speakers
* Converts speech to text
* Displays live transcript
* Stores structured transcript in database

### Tech Stack

* Chrome Extension (JS, Web APIs)
* Node.js + Express backend
* WebSocket for streaming
* Speech-to-Text API
* Database (MongoDB / MySQL)

---

## Deliverables

* Monitoring script
* Terraform configuration files
* Chrome extension source code
* Backend code
* Screenshots of outputs

---

**Author:** Aditya Tiwari
MCA – DevSecOps Assignment
