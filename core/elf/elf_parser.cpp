#include <iostream>
#include <fstream>
#include <elf.h>

int main(int argc,char** argv)
{
    if(argc<2)
        return 0;

    std::ifstream f(argv[1],std::ios::binary);

    Elf64_Ehdr hdr{};
    f.read((char*)&hdr,sizeof(hdr));

    std::cout<<"entry: 0x"
             <<std::hex
             <<hdr.e_entry
             <<std::endl;

    return 0;
}