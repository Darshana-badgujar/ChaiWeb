package com.chai;
import jakarta.persistence.*;
import java.time.Instant;

@Entity
public class ChaiOrder {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String phone;
    @Column(length = 2000)
    private String items;
    private int total;
    private Instant createdAt = Instant.now();

    protected ChaiOrder() {}
    public ChaiOrder(String name, String phone, String items, int total) {
        this.name = name; this.phone = phone; this.items = items; this.total = total;
    }
    public Long getId() { return id; }
    public int getTotal() { return total; }
}
