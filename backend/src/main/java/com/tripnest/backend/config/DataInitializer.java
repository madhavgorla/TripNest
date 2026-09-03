package com.tripnest.backend.config;
import com.tripnest.backend.entity.*; import com.tripnest.backend.repository.*; import org.springframework.boot.CommandLineRunner; import org.springframework.context.annotation.Bean; import org.springframework.context.annotation.Configuration; import java.time.Instant;
@Configuration public class DataInitializer {
 @Bean CommandLineRunner seed(RoleRepository roles, DestinationRepository destinations){ return args->{
   for(String name:new String[]{"TRAVELER","GROUP_ADMIN","ADMIN"}) roles.findByName(name).orElseGet(()->roles.save(Role.builder().name(name).build()));
   if(destinations.count()==0){ destinations.save(Destination.builder().name("Goa").country("India").description("Beaches, sunsets and coastal experiences.").imageUrl("https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80").build());
   destinations.save(Destination.builder().name("Manali").country("India").description("Snowy mountains and peaceful escapes.").imageUrl("https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80").build());
   destinations.save(Destination.builder().name("Munnar").country("India").description("Tea gardens, misty hills and beautiful valleys.").imageUrl("https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80").build());
   destinations.save(Destination.builder().name("Jaipur").country("India").description("Royal architecture and vibrant heritage.").imageUrl("https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80").build()); }
 }; }
}
