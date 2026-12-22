# Ubuntu

## Installation
- get image from http://releases.ubuntu.com/16.04/ubuntu-16.04.3-server-amd64.iso

- select GRUD for boot management
unzip the .gz file on the Desktop folder and then open terminal
sudo ./
- update the ubuntu repository
path-get update
apt-get update
- verify the operating version
	1. Type any one of the following command to find os name and version in Linux:
	   cat /etc/os-release
	   lsb_release -a
	   hostnamectl

- once basic settings are done change root password
```sh
sudo su -
passwd
root@hostname:~#  passed
- make your user a sudden
usermod -aG sudo username
- install very light desktop with 
sudo apt-get install xubuntu-desktop
or
sudo apt-get install --no-install-recommends ubuntu-desktop
to remove
sudo apt-get remove ubuntu-desktop
- set hostname
sudo hostname juvm
- install ssh
sudo apt-get install openssh-server 
systemctl restart ssh
```

- create ssh keys for root and authorize ssh
```
# create rsa keys with no passphrase 
$ ssh-keygen -t rsa -P ‘'
> it adds two key under user/.ssh folder  : id_rsa and public key id_rsa.pub
# be sure the following are enabled 
$ vi  /etc/ssh/sshd_config
PermitRootLogin yes
PubkeyAuthentication yes
PasswordAuthentication yes

$ systemctl restart ssh
$ ssh-copy-id -i .ssh/id_rsa root@juvm
```

Then you should be able to ssh via root too
- install NTP to keep time sync
```sh
apt-get install -y ntp
sytemctl restart ntp
# test it
ntpq -p
```

- Install Linux image extra packages
`apt-get install -y linux-image-extra-$(uname -r) linux-image-extra-virtual`
- assess the linux version
`cat /etc/os-release`
- install docker
```sh
# install docker repository
$ apt-get install -y apt-transport-https ca-certificates curl software-properties-common
# get the GPG key
$ curl -fsSL https://download.docker.com/linux/ubuntu/gpg | apt-key add -
apt-key fingerprint 0EBFCD88

# setup docker stable repository
add-apt-repository "deb [arch=amd64] https://download.docker.com/linux/ubuntu $(lsb\_release -cs) stable”
apt-get update
apt-get install -y docker-ce
# validate it runs
docker run hello-world
- Add user to docker group
# Verify docker group is here
$ cat /etc/group
# add user
$ usermod -G docker -a jerome
# relogin the user to get the group assignment at the session level
- install node
```

- install python
```sh
apt-get install -y python-setuptools
easy_install pip
pip install docker-py
```

- install java
```sh
add-apt-repository ppa:webupd8team/java
sudo apt install openjdk-8-jdk-headless
```

- disable firewall: `sudo ufw disable`