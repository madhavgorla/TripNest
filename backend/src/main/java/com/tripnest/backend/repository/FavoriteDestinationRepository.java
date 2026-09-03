package com.tripnest.backend.repository;
import com.tripnest.backend.entity.FavoriteDestination; import org.springframework.data.jpa.repository.JpaRepository; import java.util.List;
public interface FavoriteDestinationRepository extends JpaRepository<FavoriteDestination,Long>{ List<FavoriteDestination> findByUserId(Long userId); boolean existsByUserIdAndDestinationId(Long userId,Long destinationId); void deleteByUserIdAndDestinationId(Long userId,Long destinationId); }
