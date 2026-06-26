import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(
    MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AuthProvider()),
      ],
      child: const CitizenApp(),
    ),
  );
}

class AuthProvider extends ChangeNotifier {
  bool _isAuthenticated = false;
  bool get isAuthenticated => _isAuthenticated;

  void login() {
    _isAuthenticated = true;
    notifyListeners();
  }
}

class CitizenApp extends StatelessWidget {
  const CitizenApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'RescueBridge',
      theme: ThemeData(
        primaryColor: const Color(0xFF005C53),
        scaffoldBackgroundColor: const Color(0xFFF0F4F8),
        textTheme: GoogleFonts.outfitTextTheme().copyWith(
          displayLarge: GoogleFonts.outfit(fontSize: 32, fontWeight: FontWeight.bold, color: const Color(0xFF1A1A1A)),
          bodyLarge: GoogleFonts.outfit(fontSize: 20, color: const Color(0xFF333333)),
          bodyMedium: GoogleFonts.outfit(fontSize: 18, color: const Color(0xFF4A4A4A)),
        ),
        elevatedButtonTheme: ElevatedButtonThemeData(
          style: ElevatedButton.styleFrom(
            backgroundColor: const Color(0xFF005C53),
            foregroundColor: Colors.white,
            padding: const EdgeInsets.symmetric(vertical: 20, horizontal: 24),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
            textStyle: const TextStyle(fontSize: 22, fontWeight: FontWeight.w600),
            elevation: 4,
          ),
        ),
        inputDecorationTheme: InputDecorationTheme(
          filled: true,
          fillColor: Colors.white,
          border: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: BorderSide.none),
          contentPadding: const EdgeInsets.all(24),
          labelStyle: const TextStyle(fontSize: 18, color: Color(0xFF666666)),
        ),
      ),
      home: Consumer<AuthProvider>(
        builder: (context, auth, _) {
          return auth.isAuthenticated ? const AppContainer() : const LoginScreen();
        },
      ),
    );
  }
}

class LoginScreen extends StatefulWidget {
  const LoginScreen({Key? key}) : super(key: key);

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final _phoneController = TextEditingController();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            colors: [Color(0xFFE0EAFC), Color(0xFFCFDEF3)],
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
          ),
        ),
        child: SafeArea(
          child: SingleChildScrollView(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              const SizedBox(height: 60),
              Center(
                child: Image.asset(
                  'assets/flag.png',
                  width: 120,
                  errorBuilder: (context, error, stackTrace) => const Icon(Icons.flag, size: 80, color: Color(0xFF005C53)),
                ),
              ),
              const SizedBox(height: 24),
              Text(
                'Department of Civil Protection',
                style: Theme.of(context).textTheme.bodyLarge?.copyWith(fontWeight: FontWeight.bold, color: const Color(0xFF005C53)),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 8),
              Text(
                'Citizen Portal',
                style: Theme.of(context).textTheme.displayLarge,
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 48),
              Text(
                'Enter your phone number to receive life-saving weather alerts.',
                style: Theme.of(context).textTheme.bodyLarge,
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 24),
              TextField(
                controller: _phoneController,
                keyboardType: TextInputType.phone,
                style: const TextStyle(fontSize: 24),
                decoration: const InputDecoration(
                  labelText: 'Phone Number',
                  prefixIcon: Icon(Icons.phone, size: 32, color: Color(0xFF005C53)),
                ),
              ),
              const SizedBox(height: 32),
              ElevatedButton(
                onPressed: () {
                  context.read<AuthProvider>().login();
                },
                style: ElevatedButton.styleFrom(
                  backgroundColor: const Color(0xFF005C53),
                  padding: const EdgeInsets.symmetric(horizontal: 40, vertical: 16),
                ),
                child: const Text('Verify Account', style: TextStyle(fontSize: 18, color: Colors.white)),
              ),
              const SizedBox(height: 16),
              OutlinedButton(
                onPressed: () {
                  context.read<AuthProvider>().login();
                },
                style: OutlinedButton.styleFrom(
                  padding: const EdgeInsets.symmetric(horizontal: 40, vertical: 16),
                  side: const BorderSide(color: Color(0xFF005C53), width: 2),
                ),
                child: const Text('1-Click Demo Access', style: TextStyle(fontSize: 18, color: Color(0xFF005C53), fontWeight: FontWeight.bold)),
              ),
              const SizedBox(height: 48),
              const Text(
                'Licensed under Pardon Mahara Nextlytech\nContact: +27 60 670 3346',
                textAlign: TextAlign.center,
                style: TextStyle(color: Colors.black54, fontSize: 14, height: 1.5),
              ),
            ],
          ),
        ),
      ),
      ),
    );
  }
}

class AppContainer extends StatefulWidget {
  const AppContainer({Key? key}) : super(key: key);

  @override
  State<AppContainer> createState() => _AppContainerState();
}

class _AppContainerState extends State<AppContainer> {
  int _currentIndex = 0;

  final List<Widget> _pages = [
    const DashboardScreen(),
    const GuidelinesScreen(),
    const ReportDamageScreen(),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: _pages[_currentIndex],
      bottomNavigationBar: NavigationBar(
        selectedIndex: _currentIndex,
        onDestinationSelected: (index) => setState(() => _currentIndex = index),
        backgroundColor: Colors.white,
        destinations: const [
          NavigationDestination(icon: Icon(Icons.warning_amber_rounded), label: 'Alerts'),
          NavigationDestination(icon: Icon(Icons.menu_book_rounded), label: 'Guidelines'),
          NavigationDestination(icon: Icon(Icons.camera_alt_rounded), label: 'Report'),
        ],
      ),
    );
  }
}

class DashboardScreen extends StatelessWidget {
  const DashboardScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF0F4F8),
      body: CustomScrollView(
        slivers: [
          SliverAppBar(
            expandedHeight: 250.0,
            floating: false,
            pinned: true,
            backgroundColor: const Color(0xFF005C53),
            flexibleSpace: FlexibleSpaceBar(
              title: const Text('Weather & Alerts', style: TextStyle(fontWeight: FontWeight.bold, color: Colors.white, textBaseline: TextBaseline.alphabetic)),
              background: Stack(
                fit: StackFit.expand,
                children: [
                  Image.network(
                    'https://images.unsplash.com/photo-1527482797697-8795b05a13fe?auto=format&fit=crop&w=800&q=80', // Dark dramatic storm clouds
                    fit: BoxFit.cover,
                  ),
                  Container(
                    decoration: BoxDecoration(
                      gradient: LinearGradient(
                        begin: Alignment.topCenter,
                        end: Alignment.bottomCenter,
                        colors: [Colors.transparent, const Color(0xFF005C53).withOpacity(0.8)],
                      ),
                    ),
                  ),
                ],
              ),
            ),
            actions: [
              Padding(
                padding: const EdgeInsets.only(right: 16.0),
                child: Center(
                  child: ClipRRect(
                    borderRadius: BorderRadius.circular(4),
                    child: Image.asset(
                      'assets/flag.png',
                      width: 32,
                      height: 24,
                      fit: BoxFit.cover,
                      errorBuilder: (context, error, stackTrace) => const Icon(Icons.flag, color: Colors.white),
                    ),
                  ),
                ),
              )
            ],
          ),
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.all(20),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  Container(
                    padding: const EdgeInsets.all(24),
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(24),
                      boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.05), blurRadius: 20, offset: const Offset(0, 10))],
                    ),
                    child: Row(
                      children: [
                        Container(
                          padding: const EdgeInsets.all(16),
                          decoration: BoxDecoration(color: const Color(0xFFE3F2FD), borderRadius: BorderRadius.circular(16)),
                          child: const Icon(Icons.thunderstorm_rounded, color: Color(0xFF1976D2), size: 48),
                        ),
                        const SizedBox(width: 20),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: const [
                              Text('Chimanimani', style: TextStyle(color: Colors.black54, fontSize: 16, fontWeight: FontWeight.bold)),
                              SizedBox(height: 4),
                              Text('24°C - Heavy Rain', style: TextStyle(color: Color(0xFF1A1A1A), fontSize: 24, fontWeight: FontWeight.w900)),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 32),
                  const Text('Official Warnings', style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold, color: Color(0xFF1A1A1A))),
                  const SizedBox(height: 16),
                  const WarningCard(
                    title: 'Cyclone Approaching',
                    description: 'Move to high ground immediately. Do not cross flooded rivers.',
                    severity: 'RED',
                    time: 'Just now',
                    color: Color(0xFFD32F2F),
                    icon: Icons.warning_rounded,
                  ),
                  const SizedBox(height: 20),
                  const WarningCard(
                    title: 'Heavy Rain Expected',
                    description: 'Secure your livestock and roofs before tonight.',
                    severity: 'AMBER',
                    time: '3 hours ago',
                    color: Color(0xFFF57C00),
                    icon: Icons.water_drop_rounded,
                  ),
                  const SizedBox(height: 32),
                  ElevatedButton.icon(
                    onPressed: () {},
                    icon: const Icon(Icons.location_on, size: 32),
                    label: const Text('Find Nearest Safe Zone'),
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFF1976D2),
                      padding: const EdgeInsets.symmetric(vertical: 24),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
                      elevation: 8,
                      shadowColor: const Color(0xFF1976D2).withOpacity(0.5),
                    ),
                  )
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class GuidelinesScreen extends StatelessWidget {
  const GuidelinesScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Emergency Guidelines', style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: Colors.white)),
        backgroundColor: const Color(0xFF005C53),
        centerTitle: true,
      ),
      body: ListView(
        padding: const EdgeInsets.all(20),
        children: [
          _buildGuidelineCard('During a Flood', Icons.waves, [
            'Do not walk, swim, or drive through flood waters.',
            'Move to higher ground immediately.',
            'Stay off bridges over fast-moving water.',
          ]),
          const SizedBox(height: 16),
          _buildGuidelineCard('During a Cyclone', Icons.cyclone, [
            'Stay indoors and away from windows.',
            'Turn off electricity and gas.',
            'Listen to official radio broadcasts.',
          ]),
        ],
      ),
    );
  }

  Widget _buildGuidelineCard(String title, IconData icon, List<String> points) {
    return Card(
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
      child: Padding(
        padding: const EdgeInsets.all(20.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Icon(icon, size: 32, color: const Color(0xFF005C53)),
                const SizedBox(width: 12),
                Text(title, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.bold)),
              ],
            ),
            const Divider(height: 32),
            ...points.map((p) => Padding(
              padding: const EdgeInsets.only(bottom: 12.0),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('• ', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
                  Expanded(child: Text(p, style: const TextStyle(fontSize: 18))),
                ],
              ),
            )),
          ],
        ),
      ),
    );
  }
}

class ReportDamageScreen extends StatefulWidget {
  const ReportDamageScreen({Key? key}) : super(key: key);

  @override
  State<ReportDamageScreen> createState() => _ReportDamageScreenState();
}

class _ReportDamageScreenState extends State<ReportDamageScreen> {
  bool _isLocating = false;
  bool _hasLocation = false;
  bool _hasPhoto = false;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Report Damage', style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: Colors.white)),
        backgroundColor: const Color(0xFF005C53),
        centerTitle: true,
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            const Text('Help the government assess damage by securely reporting infrastructure or crop damage.', style: TextStyle(fontSize: 18)),
            const SizedBox(height: 32),
            
            // Photo Section
            Container(
              height: 200,
              decoration: BoxDecoration(
                color: Colors.grey[300],
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: Colors.grey[400]!),
              ),
              child: _hasPhoto 
                ? const Center(child: Icon(Icons.check_circle, color: Colors.green, size: 64))
                : Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      const Icon(Icons.camera_alt, size: 64, color: Colors.grey),
                      const SizedBox(height: 16),
                      ElevatedButton(
                        onPressed: () => setState(() => _hasPhoto = true),
                        child: const Text('Take Photo'),
                      )
                    ],
                  ),
            ),
            const SizedBox(height: 24),
            
            // Location Section
            ListTile(
              contentPadding: EdgeInsets.zero,
              leading: const Icon(Icons.my_location, size: 32),
              title: const Text('GPS Location', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
              subtitle: Text(_hasLocation ? 'Location Acquired: -19.82, 32.85' : 'Location Required', style: const TextStyle(fontSize: 16)),
              trailing: _isLocating 
                  ? const CircularProgressIndicator() 
                  : _hasLocation 
                      ? const Icon(Icons.check, color: Colors.green, size: 32)
                      : ElevatedButton(
                          onPressed: () async {
                            setState(() => _isLocating = true);
                            await Future.delayed(const Duration(seconds: 2));
                            setState(() {
                              _isLocating = false;
                              _hasLocation = true;
                            });
                          },
                          child: const Text('Locate'),
                        ),
            ),
            const SizedBox(height: 48),
            ElevatedButton(
              onPressed: (_hasLocation && _hasPhoto) ? () {
                ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Report submitted securely!')));
                setState(() { _hasLocation = false; _hasPhoto = false; });
              } : null,
              style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFFD32F2F)),
              child: const Text('Submit Official Report'),
            ),
          ],
        ),
      ),
    );
  }
}

class WarningCard extends StatelessWidget {
  final String title;
  final String description;
  final String severity;
  final String time;
  final Color color;
  final IconData icon;

  const WarningCard({
    Key? key,
    required this.title,
    required this.description,
    required this.severity,
    required this.time,
    required this.color,
    required this.icon,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(20),
        boxShadow: [
          BoxShadow(color: color.withOpacity(0.15), blurRadius: 20, offset: const Offset(0, 10)),
        ],
        border: Border.all(color: color.withOpacity(0.3), width: 2),
      ),
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          borderRadius: BorderRadius.circular(20),
          onTap: () {},
          child: Padding(
            padding: const EdgeInsets.all(24.0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                      decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(30)),
                      child: Text(severity, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 16, letterSpacing: 1.2)),
                    ),
                    Text(time, style: TextStyle(color: Colors.grey[600], fontSize: 16, fontWeight: FontWeight.w500)),
                  ],
                ),
                const SizedBox(height: 16),
                Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Container(
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(color: color.withOpacity(0.1), shape: BoxShape.circle),
                      child: Icon(icon, color: color, size: 40),
                    ),
                    const SizedBox(width: 16),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(title, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 24, color: Colors.black87, height: 1.2)),
                          const SizedBox(height: 8),
                          Text(description, style: TextStyle(color: Colors.grey[800], fontSize: 18, height: 1.5)),
                        ],
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
