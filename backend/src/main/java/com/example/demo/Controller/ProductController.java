package com.example.demo.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.Product;
import com.example.demo.repository.ProductRepo;

@RequestMapping("/api")
@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class ProductController {
	@Autowired
	ProductRepo repo;
	
	@GetMapping("/product")
	public List<Product> getAll(){
		return repo.findAll();
	}
	
	@GetMapping("/product/{id}")
	public Product getById(@PathVariable int id)
	{
		return repo.findById(id).get();
	}
	
	@PostMapping("/product")
	public Product save(@RequestBody Product product)
	{
		return repo.save(product);
	}
	
	@PutMapping("/product")
	public Product edit(@RequestBody Product product)
	{
		return repo.save(product);
	}
	
	@DeleteMapping("/product/{id}")
	public ResponseEntity<HttpStatus> delete(@PathVariable int id)
	{
		repo.deleteById(id);
		return new ResponseEntity<>(HttpStatus.NO_CONTENT);
	}
}
