package com.nextbyte;

import org.springframework.boot.SpringApplication;

public class TestNextbyteApplication {

	public static void main(String[] args) {
		SpringApplication.from(NextbyteApplication::main).with(TestcontainersConfiguration.class).run(args);
	}

}
