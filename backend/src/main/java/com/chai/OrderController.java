package com.chai;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
@CrossOrigin(origins = "https://chaiweb.onrender.com")
@RestController
@RequestMapping("/api/orders")
public class OrderController {
    // prices server par hi rehte hain, browser ka total trust nahi karte
    private static final Map<String, Integer> PRICES = Map.ofEntries(
        Map.entry("Kulhad masala chai", 30),
        Map.entry("Adrak chai", 25),
        Map.entry("Elaichi chai", 25),
        Map.entry("Kesar chai", 45),
        Map.entry("Tandoori chai", 50),
        Map.entry("Gud wali chai", 30),
        Map.entry("Cutting chai", 12),
        Map.entry("Special doodh chai", 20),
        Map.entry("Irani chai", 30),
        Map.entry("Sulaimani chai", 25),
        Map.entry("Kashmiri kahwa", 60),
        Map.entry("Noon chai", 50),
        Map.entry("Tulsi chai", 25),
        Map.entry("Lemongrass chai", 25),
        Map.entry("Pudina chai", 25),
        Map.entry("Green tea", 30),
        Map.entry("Black tea", 15),
        Map.entry("Lemon tea", 20),
        Map.entry("Chocolate chai", 40),
        Map.entry("Rose chai", 35),
        Map.entry("Paan chai", 40),
        Map.entry("Butterscotch chai", 40),
        Map.entry("Lemon iced tea", 60),
        Map.entry("Peach iced tea", 70),
        Map.entry("Thandi masala chai", 60));

    public record OrderRequest(String name, String phone, Map<String, Integer> items) {}
    public record OrderResponse(Long id, int total) {}

    private final OrderRepository repo;
    public OrderController(OrderRepository repo) { this.repo = repo; }

    @PostMapping
    public OrderResponse create(@RequestBody OrderRequest req) {
        if (req.name() == null || req.name().isBlank() || req.name().length() > 80
                || req.phone() == null || !req.phone().matches("\\d{10}")
                || req.items() == null || req.items().isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid order");
        }
        int total = 0;
        for (var e : req.items().entrySet()) {
            Integer qty = e.getValue();
            if (!PRICES.containsKey(e.getKey()) || qty == null || qty < 1 || qty > 20) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid item");
            }
            total += PRICES.get(e.getKey()) * qty;
        }
        var saved = repo.save(new ChaiOrder(req.name(), req.phone(), req.items().toString(), total));
        return new OrderResponse(saved.getId(), saved.getTotal());
    }
}
